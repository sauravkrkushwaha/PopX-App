import User from "../models/User.model.js";

export const getProfile = async (req, res) => {
  const user = await User.findById(req.userId).select("-password");
  res.json(user);
};
