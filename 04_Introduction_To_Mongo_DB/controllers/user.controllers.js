export const home = (req, res) => {
  res.send("Hello, World!");
};

export const createUser = async (req, res) => {
  console.log(req.body);
  try {
    const { name, age, email, username, password } = req.body;

    const user = await User.create({
      name,
      age,
      email,
      username,
      password,
    });

    res.status(201).json({ message: "User created successfully", user });
  } catch (error) {
    console.error("Error creating user:", error);
    res.status(500).json(error);
  }
};

export const insertManyUsers = async (req, res) => {
  try {
    const users = await User.insertMany(req.body);

    res.status(201).json({
      message: "Users created successfully",
      users
    });
  } catch (error) {
    console.error(error);
    res.status(500).json(error);
  }
};

export const readUser = async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json({ message: "Users retrieved successfully", users });
  } catch (error) {
    console.error("Error retrieving users:", error);
    res.status(500).json({ message: "Error retrieving users", error });
  }
};


export const updateByUserName = async (req, res) => {
  try {
    const { username } = req.params;
    let name = req.body.name;
    const user = await User.findOneAndUpdate({ username },  {name}, { new: true });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({ message: "User updated successfully", user });
  } catch (error) {
    console.error("Error updating user:", error);
    res.status(500).json({ message: "Error updating user", error });
  }
};


export const updateUser = async (req, res) => {
  try {
    const { userName } = req.params;
    const user = await User.findOne({ name: userName });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({ message: "User retrieved successfully", user });
  } catch (error) {
    console.error("Error retrieving user:", error);
    res.status(500).json({ message: "Error retrieving user", error });
  }
}

export const updateByEmail = async (req, res) => {
  try {
    
    let {name , age  ,email} = req.body;
    const user = await User.updateOne({ email },  {name , age}, { new: true });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({ message: "User updated successfully", user });
  } catch (error) {
    console.error("Error updating user:", error);
    res.status(500).json({ message: "Error updating user", error });
  }
}

export const deleteUser = async (req, res) => {
  try {
    let {userName} = req.body;
    let user = await User.deleteOne({ username: userName });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({ message: "User deleted successfully", user });
  } catch (error) {
    console.error("Error deleting user:", error);
    res.status(500).json({ message: "Error deleting user", error });
  }
};


export const deleteUserByUserName = async (req, res) => {
  try {
    let username = req.params;
    let user = await User.findOneAndDelete(username );
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({ message: "User deleted successfully", user });
  } catch (error) {
    console.error("Error deleting user:", error);
    res.status(500).json({ message: "Error deleting user", error });
  }
};