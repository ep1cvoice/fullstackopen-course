const blogsRouter = require('express').Router();
const { userExtractor } = require('../utils/middleware');
const Blog = require('../models/blog');
const User = require('../models/user');

const creatorFields = { username: 1, name: 1 };

blogsRouter.get('/', async (request, response) => {
	const blogs = await Blog.find({}).populate('user', creatorFields);
	response.json(blogs);
});

blogsRouter.post('/', userExtractor, async (request, response) => {
	const user = request.user;

	const blog = new Blog({ ...request.body, user: user._id });

	const savedBlog = await blog.save();
	user.blogs = user.blogs.concat(savedBlog._id);
	await user.save();

	await savedBlog.populate('user', creatorFields);
	response.status(201).json(savedBlog);
});

blogsRouter.delete('/:id', userExtractor, async (request, response) => {
	const user = request.user;

	const blog = await Blog.findById(request.params.id);
	if (!blog) {
		return response.status(204).end();
	}

	if (blog.user?.toString() !== user.id) {
		return response.status(403).json({ error: 'only the creator can delete blog' });
	}

	await blog.deleteOne();
	await User.updateOne({ _id: user._id }, { $pull: { blogs: blog._id } });

	response.status(204).end();
});

blogsRouter.put('/:id', async (request, response) => {
	const { title, author, url, likes } = request.body;

	const updatedBlog = await Blog.findByIdAndUpdate(
		request.params.id,
		{ title, author, url, likes },
		{ returnDocument: 'after', runValidators: true },
	).populate('user', creatorFields);

	if (!updatedBlog) {
		return response.status(404).end();
	}

	response.json(updatedBlog);
});

module.exports = blogsRouter;
