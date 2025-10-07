const asyncHandler = require('express-async-handler');
const axios = require('axios');
const User = require('../models/User');
const jwt = require('jsonwebtoken');

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  });
};

const registerUser = asyncHandler(async (req, res) => {
  const { name, email, password, phone, address, pincode } = req.body;

  const userExists = await User.findOne({ email });

  if (userExists) {
    res.status(400);
    throw new Error('User already exists');
  }

  let city = '';
  let country = '';
  try {
    const { data } = await axios.get(`${process.env.PINCODE_API_URL}${pincode}`);
    if (data && data[0].Status === 'Success') {
      const postOffice = data[0].PostOffice[0];
      city = postOffice.District;
      country = postOffice.Country;
    } else {
        throw new Error('Invalid Pincode');
    }
  } catch (error) {
    res.status(400);
    throw new Error('Could not validate pincode. Please check and try again.');
  }

  const user = await User.create({
    name,
    email,
    password,
    phone,
    address,
    pincode,
    city,
    country,
  });

  if (user) {
    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      token: generateToken(user._id),
    });
  } else {
    res.status(400);
    throw new Error('Invalid user data');
  }
});

const authUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });

  if (user && (await user.matchPassword(password))) {
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      token: generateToken(user._id),
    });
  } else {
    res.status(401);
    throw new Error('Invalid email or password');
  }
});

const forgotPassword = asyncHandler(async (req, res) => {
  
    const { email } = req.body;
    const user = await User.findOne({ email });

    if(user) {
         console.log(`Password reset requested for ${email}. In a real app, an email would be sent.`);
         res.json({ message: 'If a user with that email exists, a password reset link has been sent.' });
    } else {
         res.json({ message: 'If a user with that email exists, a password reset link has been sent.' });
    }
});


module.exports = { registerUser, authUser, forgotPassword };