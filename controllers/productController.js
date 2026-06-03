const Product = require('../models/Product');

exports.getProducts = async (req, res) => {
  try {
    const page = parseInt(req.query.page, 10) || 1;
    const limit = 8;
    const skip = (page - 1) * limit;

    const search = (req.query.search || '').trim();
    const category = (req.query.category || '').trim();
    const brand = (req.query.brand || '').trim();
    const sort = req.query.sort || 'latest';

    const query = {};

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { brand: { $regex: search, $options: 'i' } }
      ];
    }

    if (category) query.category = category;
    if (brand) query.brand = brand;

    const sortOption = {
      latest: { createdAt: -1 },
      price_asc: { price: 1 },
      price_desc: { price: -1 },
      name_asc: { title: 1 }
    }[sort] || { createdAt: -1 };

    const [products, totalProducts, categories, brands] = await Promise.all([
      Product.find(query).sort(sortOption).skip(skip).limit(limit),
      Product.countDocuments(query),
      Product.distinct('category'),
      Product.distinct('brand')
    ]);

    const totalPages = Math.max(1, Math.ceil(totalProducts / limit));

    res.render('products/index', {
      title: 'Products',
      products,
      currentPage: page,
      totalPages,
      totalProducts,
      filters: { search, category, brand, sort },
      categories,
      brands
    });
  } catch (error) {
    req.flash('error_msg', 'Unable to load products.');
    res.redirect('/');
  }
};
