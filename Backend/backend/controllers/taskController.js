const Task = require('../models/Task');
const { AppError, catchAsync } = require('../utils/errorHandler');

/**
 * @desc    Get all tasks (user's own tasks or all if admin)
 * @route   GET /api/v1/tasks
 * @access  Private
 */
exports.getTasks = catchAsync(async (req, res, next) => {
  const { status, priority, sortBy = '-createdAt' } = req.query;

  // Build query based on role
  let query = req.user.role === 'admin' ? {} : { user: req.user.id };

  // Add filters
  if (status) query.status = status;
  if (priority) query.priority = priority;

  const tasks = await Task.find(query)
    .populate('user', 'name email')
    .sort(sortBy);

  res.status(200).json({
    success: true,
    count: tasks.length,
    data: tasks,
  });
});

/**
 * @desc    Get single task by ID
 * @route   GET /api/v1/tasks/:id
 * @access  Private
 */
exports.getTask = catchAsync(async (req, res, next) => {
  const task = await Task.findById(req.params.id).populate('user', 'name email');

  if (!task) {
    return next(new AppError('Task not found', 404));
  }

  // Check authorization - user can only see their own tasks (admin can see all)
  if (req.user.role !== 'admin' && task.user._id.toString() !== req.user.id) {
    return next(new AppError('Not authorized to access this task', 403));
  }

  res.status(200).json({
    success: true,
    data: task,
  });
});

/**
 * @desc    Create new task
 * @route   POST /api/v1/tasks
 * @access  Private
 */
exports.createTask = catchAsync(async (req, res, next) => {
  const { title, description, status, priority, dueDate, tags } = req.body;

  if (!title) {
    return next(new AppError('Please provide a task title', 400));
  }

  const task = await Task.create({
    title,
    description,
    status: status || 'pending',
    priority: priority || 'medium',
    dueDate,
    tags: tags || [],
    user: req.user.id,
  });

  const populatedTask = await task.populate('user', 'name email');

  res.status(201).json({
    success: true,
    message: 'Task created successfully',
    data: populatedTask,
  });
});

/**
 * @desc    Update task
 * @route   PUT /api/v1/tasks/:id
 * @access  Private
 */
exports.updateTask = catchAsync(async (req, res, next) => {
  let task = await Task.findById(req.params.id);

  if (!task) {
    return next(new AppError('Task not found', 404));
  }

  // Check authorization
  if (req.user.role !== 'admin' && task.user.toString() !== req.user.id) {
    return next(new AppError('Not authorized to update this task', 403));
  }

  // Update allowed fields
  const { title, description, status, priority, dueDate, tags } = req.body;
  if (title) task.title = title;
  if (description) task.description = description;
  if (status) task.status = status;
  if (priority) task.priority = priority;
  if (dueDate) task.dueDate = dueDate;
  if (tags) task.tags = tags;

  task = await task.save();
  const populatedTask = await task.populate('user', 'name email');

  res.status(200).json({
    success: true,
    message: 'Task updated successfully',
    data: populatedTask,
  });
});

/**
 * @desc    Delete task
 * @route   DELETE /api/v1/tasks/:id
 * @access  Private
 */
exports.deleteTask = catchAsync(async (req, res, next) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    return next(new AppError('Task not found', 404));
  }

  // Check authorization
  if (req.user.role !== 'admin' && task.user.toString() !== req.user.id) {
    return next(new AppError('Not authorized to delete this task', 403));
  }

  await Task.findByIdAndDelete(req.params.id);

  res.status(200).json({
    success: true,
    message: 'Task deleted successfully',
  });
});

/**
 * @desc    Get task statistics
 * @route   GET /api/v1/tasks/stats/summary
 * @access  Private
 */
exports.getTaskStats = catchAsync(async (req, res, next) => {
  const query = req.user.role === 'admin' ? {} : { user: req.user.id };

  const stats = await Task.aggregate([
    { $match: query },
    {
      $group: {
        _id: null,
        totalTasks: { $sum: 1 },
        pending: {
          $sum: {
            $cond: [{ $eq: ['$status', 'pending'] }, 1, 0],
          },
        },
        inProgress: {
          $sum: {
            $cond: [{ $eq: ['$status', 'in-progress'] }, 1, 0],
          },
        },
        completed: {
          $sum: {
            $cond: [{ $eq: ['$status', 'completed'] }, 1, 0],
          },
        },
      },
    },
  ]);

  res.status(200).json({
    success: true,
    data: stats[0] || { totalTasks: 0, pending: 0, inProgress: 0, completed: 0 },
  });
});
