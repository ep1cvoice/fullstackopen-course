const { test, expect, describe, beforeEach } = require('@playwright/test')
const { loginWith, createBlog, likeBlog } = require('./helper')

const user = {
  username: 'e2e-user',
  name: 'E2E User',
  password: 'sekret'
}

const otherUser = {
  username: 'e2e-other',
  name: 'Other User',
  password: 'sekret'
}

const blog = {
  title: 'Testing with Playwright',
  author: 'Test Author',
  url: 'https://example.com/playwright'
}

describe('Blog app', () => {
  beforeEach(async ({ page, request }) => {
    const reset = await request.post('/api/testing/reset')
    expect(reset.status(), 'backend must run with npm run start:test').toBe(204)

    const created = await request.post('/api/users', { data: user })
    expect(created.status()).toBe(201)

    await page.goto('/login')
  })

  test('login form is shown on the login page', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Log in to application' })).toBeVisible()
    await expect(page.getByLabel('username')).toBeVisible()
    await expect(page.getByLabel('password')).toBeVisible()
    await expect(page.getByRole('button', { name: 'login' })).toBeVisible()
  })

  describe('Login', () => {
    test('succeeds with correct credentials', async ({ page }) => {
      await loginWith(page, user.username, user.password)

      await expect(page.getByText(`${user.name} is logged in`)).toBeVisible()
    })

    test('fails with wrong credentials', async ({ page }) => {
      await loginWith(page, user.username, 'wrong')

      await expect(page.getByText('invalid credentials')).toBeVisible()
      await expect(page.getByText(`${user.name} is logged in`)).not.toBeVisible()
    })
  })

  describe('When logged in', () => {
    beforeEach(async ({ page }) => {
      await loginWith(page, user.username, user.password)
    })

    test('a new blog can be created', async ({ page }) => {
      await createBlog(page, blog)

      await expect(page.getByText(`${blog.title} ${blog.author}`)).toBeVisible()
    })

    test('a blog can be liked', async ({ page }) => {
      await createBlog(page, blog)
      await page.getByRole('button', { name: 'view' }).click()
      await expect(page.getByText('likes 0')).toBeVisible()

      await page.getByRole('button', { name: 'like' }).click()

      await expect(page.getByText('likes 1')).toBeVisible()
    })

    test('the creator of a blog can delete it', async ({ page }) => {
      await createBlog(page, blog)
      await page.getByRole('button', { name: 'view' }).click()

      page.once('dialog', dialog => dialog.accept())
      await page.getByRole('button', { name: 'remove' }).click()

      await expect(page.getByText(`blog ${blog.title} removed`)).toBeVisible()
      await expect(page.getByText(`${blog.title} ${blog.author}`)).not.toBeVisible()
    })

    test('only the creator of a blog sees the remove button', async ({ page, request }) => {
      const created = await request.post('/api/users', { data: otherUser })
      expect(created.status()).toBe(201)

      await createBlog(page, blog)
      await page.getByRole('button', { name: 'view' }).click()
      await expect(page.getByRole('button', { name: 'remove' })).toBeVisible()

      await page.getByRole('button', { name: 'logout' }).click()
      await page.getByRole('link', { name: 'login' }).click()
      await loginWith(page, otherUser.username, otherUser.password)
      await expect(page.getByText(`${otherUser.name} is logged in`)).toBeVisible()

      await page.getByRole('button', { name: 'view' }).click()
      await expect(page.getByText('likes 0')).toBeVisible()
      await expect(page.getByRole('button', { name: 'remove' })).not.toBeVisible()
    })

    test('blogs are ordered by likes, the most liked first', async ({ page }) => {
      for (const title of ['First blog', 'Second blog', 'Third blog']) {
        await createBlog(page, { ...blog, title })
        await expect(page.locator('.blog').filter({ hasText: title })).toBeVisible()
      }

      await likeBlog(page, 'First blog', 1)
      await likeBlog(page, 'Second blog', 3)
      await likeBlog(page, 'Third blog', 2)

      await expect(page.locator('.blog')).toContainText([
        'Second blog',
        'Third blog',
        'First blog'
      ])
    })
  })
})
