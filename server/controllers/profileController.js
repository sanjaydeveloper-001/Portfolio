import Profile from '../models/Profile.js';

// @desc    Get profile
// @route   GET /user/profile
export const getProfile = async (req, res) => {
  try {
    let profile = await Profile.findOne().select('-cvFile.data').sort({ updatedAt: -1 });
    if (!profile) {
      profile = new Profile({
        name: '', age: '', domain: '', summary: '',
        location: '', phone: '', email: '', cvLink: '',
        profilePhoto: '', contact: [], social: [],
      });
      await profile.save();
    }
    // Ensure contact and social are always arrays
    const data = profile.toObject();
    data.contact = Array.isArray(data.contact) ? data.contact : [];
    data.social  = Array.isArray(data.social)  ? data.social  : [];
    if (data.cvFile?.filename) {
      const protocol = req.get('x-forwarded-proto') || req.protocol;
      const host = req.get('x-forwarded-host') || req.get('host');
      data.cvFileUrl = `${protocol}://${host}/user/profile/cv`;
    }
    res.json(data);
  } catch (err) {
    console.error('getProfile error:', err.message);
    res.status(500).json({ message: err.message });
  }
};

// @desc    Update profile
// @route   PUT /user/profile
export const updateProfile = async (req, res) => {
  try {
    const { cvFile, cvFileUrl, ...profileData } = req.body;
    let profile = await Profile.findOne();
    if (!profile) {
      profile = new Profile(profileData);
    } else {
      Object.assign(profile, profileData);
    }
    // Ensure arrays are always arrays before saving
    if (!Array.isArray(profile.contact)) profile.contact = [];
    if (!Array.isArray(profile.social))  profile.social  = [];
    await profile.save();
    res.json(profile);
  } catch (err) {
    console.error('updateProfile error:', err.message);
    res.status(400).json({ message: err.message });
  }
};

// @desc    Upload CV file
// @route   PUT /user/profile/cv
export const uploadProfileCV = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No CV file uploaded' });
    }

    let profile = await Profile.findOne();
    if (!profile) profile = new Profile();

    profile.cvFile = {
      data: req.file.buffer,
      contentType: req.file.mimetype,
      filename: req.file.originalname.replace(/\\/g, '/').split('/').pop().replace(/[\r\n"]/g, ''),
      size: req.file.size,
    };
    await profile.save();

    const protocol = req.get('x-forwarded-proto') || req.protocol;
    const host = req.get('x-forwarded-host') || req.get('host');
    res.json({
      cvFile: {
        filename: profile.cvFile.filename,
        contentType: profile.cvFile.contentType,
        size: profile.cvFile.size,
      },
      cvFileUrl: `${protocol}://${host}/user/profile/cv`,
    });
  } catch (err) {
    console.error('uploadProfileCV error:', err.message);
    res.status(500).json({ message: err.message });
  }
};

// @desc    Download CV file
// @route   GET /user/profile/cv
export const getProfileCV = async (req, res) => {
  try {
    const profile = await Profile.findOne().select('cvFile');
    if (!profile?.cvFile?.data) {
      return res.status(404).json({ message: 'No CV file has been uploaded' });
    }

    res.set('Content-Type', profile.cvFile.contentType);
    res.set('Content-Length', profile.cvFile.size);
    res.attachment(profile.cvFile.filename);
    res.send(profile.cvFile.data);
  } catch (err) {
    console.error('getProfileCV error:', err.message);
    res.status(500).json({ message: err.message });
  }
};

// @desc    Remove CV file
// @route   DELETE /user/profile/cv
export const deleteProfileCV = async (req, res) => {
  try {
    const profile = await Profile.findOne();
    if (!profile?.cvFile) {
      return res.status(404).json({ message: 'No CV file has been uploaded' });
    }

    profile.cvFile = undefined;
    await profile.save();
    res.json({ message: 'CV file removed' });
  } catch (err) {
    console.error('deleteProfileCV error:', err.message);
    res.status(500).json({ message: err.message });
  }
};