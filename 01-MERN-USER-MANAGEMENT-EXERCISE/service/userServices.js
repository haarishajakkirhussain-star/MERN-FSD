
const User = require("../model/userSchema");
const createUserService = async (data) => {
    return await User.create(data);
};

const getAllUsersService = async () => {
    return await User.find();
};


const getUserByIdService = async (id) => {
    return await User.findById(id);
};

const updateUserService = async (id, data) => {
    return await User.findByIdAndUpdate(id, data, {
        new: true,
        runValidators: true
    });
};

const deleteUserService = async (id) => {
    return await User.findByIdAndDelete(id);
};

const patchUserService = async (id, data) => {
    return await User.findByIdAndUpdate(
        id,
        { $set: data },
        {
            new: true,
            runValidators: true
        }
    );
};

module.exports = {
    createUserService,
    getAllUsersService,
    getUserByIdService,
    updateUserService,
    deleteUserService,
    patchUserService
};
