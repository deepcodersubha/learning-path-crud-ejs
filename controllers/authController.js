const User = require('../models/User');

exports.getRegister = (req, res) => {
  res.render('auth/register', { title: 'Register', formData: {} });
};

exports.postRegister = async (req, res) => {
  try {
    const { name, email, password, confirmPassword } = req.body;
    const formData = { name, email };

    if (!name || !email || !password || !confirmPassword) {
      req.flash('error_msg', 'All fields are required.');
      return res.status(400).render('auth/register', { title: 'Register', formData });
    }

    if (password !== confirmPassword) {
      req.flash('error_msg', 'Passwords do not match.');
      return res.status(400).render('auth/register', { title: 'Register', formData });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      req.flash('error_msg', 'Email already registered.');
      return res.status(400).render('auth/register', { title: 'Register', formData });
    }

    await User.create({ name, email, password });
    req.flash('success_msg', 'Account created successfully. Please log in.');
    res.redirect('/login');
  } catch (error) {
    req.flash('error_msg', 'Something went wrong while registering.');
    res.status(500).render('auth/register', { title: 'Register', formData: req.body });
  }
};

exports.getLogin = (req, res) => {
  res.render('auth/login', { title: 'Login', formData: {} });
};

exports.postLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    const formData = { email };

    const user = await User.findOne({ email });
    if (!user) {
      req.flash('error_msg', 'Invalid credentials.');
      return res.status(400).render('auth/login', { title: 'Login', formData });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      req.flash('error_msg', 'Invalid credentials.');
      return res.status(400).render('auth/login', { title: 'Login', formData });
    }

    req.session.user = {
      id: user._id,
      name: user.name,
      email: user.email
    };

    req.flash('success_msg', 'Logged in successfully.');
    res.redirect('/products');
  } catch (error) {
    req.flash('error_msg', 'Something went wrong while logging in.');
    res.status(500).render('auth/login', { title: 'Login', formData: req.body });
  }
};

exports.logout = (req, res) => {
  req.session.destroy(() => {
    res.redirect('/login');
  });
};
