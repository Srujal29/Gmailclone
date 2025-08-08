// email.controller.js
const Email = require('../models/email.model');

exports.createEmail = async (req, res) => {
  try {
    const { to, subject, message } = req.body;

    // Assuming your auth middleware adds userId to req.userId
    const userId = req.userId;
    if (!userId) {
      return res.status(401).json({ success: false, message: 'Unauthorized' });
    }

    const email = await Email.create({
      to,
      subject,
      message,
      userId,
    });

    res.status(201).json({ success: true, data: email });
  } catch (error) {
    console.error("❌ Failed to create email:", error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

exports.deleteEmail = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedEmail = await Email.findByIdAndDelete(id);

    if (!deletedEmail) {
      return res.status(404).json({ success: false, message: 'Email not found.' });
    }

    res.status(200).json({ success: true, message: 'Email deleted successfully', data: deletedEmail });

  } catch (error) {
    console.error("❌ Failed to delete email:", error);
    if (error.name === 'CastError') {
      return res.status(400).json({ success: false, message: 'Invalid Email ID format.' });
    }
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

exports.getAllEmailById = async (req, res) => {
  try {
    // Make sure userId comes from your auth middleware
    const userId = req.userId;
    if (!userId) {
      return res.status(401).json({ success: false, message: 'Unauthorized' });
    }

    const emails = await Email.find({ userId });

    return res.status(200).json({ success: true, emails });
  } catch (error) {
    console.error("❌ Failed to fetch emails:", error);
    return res.status(500).json({ success: false, message: 'Server Error' });
  }
};
