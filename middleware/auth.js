function isAuthenticated(req, res, next) {
  if (req.session.user) return next();
  req.flash('error_msg', 'Please log in to continue.');
  return res.redirect('/login');
}

function isGuest(req, res, next) {
  if (!req.session.user) return next();
  return res.redirect('/products');
}

function attachUser(req, res, next) {
  res.locals.user = req.session.user || null;
  next();
}

module.exports = { isAuthenticated, isGuest, attachUser };
