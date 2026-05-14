const Group = require('../models/Group');

// Create a group
exports.createGroup = async (req, res) => {
  try {
    const { groupName, groupPurpose, createdBy } = req.body;

    const newGroup = new Group({ groupName, groupPurpose, createdBy });
    const savedGroup = await newGroup.save();

    res.status(201).json(savedGroup);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create group' });
  }
};

// Get all groups created by an alumni
exports.getGroupsByAlumni = async (req, res) => {
  try {
    const { userId } = req.params;

    const groups = await Group.find({ createdBy: userId }).sort({ createdAt: -1 });
    res.json(groups);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch groups' });
  }
};

// Send message to a group
exports.sendMessageToGroup = async (req, res) => {
  try {
    const { groupId } = req.params;
    const { sender, text } = req.body;

    const group = await Group.findById(groupId);
    if (!group) return res.status(404).json({ error: 'Group not found' });

    group.messages.push({ sender, text });
    await group.save();

    res.status(200).json({ message: 'Message sent successfully', group });
  } catch (err) {
    res.status(500).json({ error: 'Failed to send message' });
  }
};

// Delete group
exports.deleteGroup = async (req, res) => {
  try {
    const { groupId } = req.params;

    await Group.findByIdAndDelete(groupId);
    res.json({ message: 'Group deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete group' });
  }
};
