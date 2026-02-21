import mongoose, { Schema } from "mongoose";
import { deleteFromCloudinary, deleteCloudinaryFolder, uploadOnCloudinary } from "../lib/cloudinary.config";
import { getCloudinaryPublicId } from "../lib/getCloudinaryPublicId";
import { IUser, User } from "../models/user.model";
import { ApiError } from "../utils/ApiError";
import { sendDeleteAccountEmail } from "../lib/emails/sendDeleteAccountEmailCode";
import { generateVerificationCode } from "../lib/generateVerificationCode";
import { sendVerificationEmail } from "../lib/emails/sendVerificationEmail";

const getUserProfile = async (userId: string) => {
  const user = await User.findById(userId);

  if (!user) {
    throw new ApiError(404, "User not found!");
  } else {
    return user;
  }
}

const updateUserProfile = async (userId: string, userDetails: Pick<IUser, "name" | "handle" | "bio">) => {
  let user = await User.findOne({ handle: userDetails.handle, _id: { $ne: userId } });

  if (user) {
    throw new ApiError(400, "Handle is already in use")
  } else {
    user = await User.findByIdAndUpdate(userId,
      {
        $set: userDetails
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!user) {
      throw new ApiError(404, "User not found");
    }

    return true;
  }
}

const uploadProfilePic = async (userId: string, avatarLocalPath: string) => {
  const result = await uploadOnCloudinary(avatarLocalPath, 'MERN_Auth_Template/profiles/' + userId);

  if (!result) {
    throw new ApiError(400, "Avatar file is required!");
  }

  await User.findByIdAndUpdate(
    userId,
    {
      avatar: result.secure_url
    }
  )

  return true;
}

const deleteProfilePic = async (userId: string) => {
  const user = await User.findById(userId);

  if (!user) {
    throw new ApiError(404, "User not found")
  } else if (!user?.avatar) {
    throw new ApiError(409, "User does not have a profile pic")
  }
  else {
    const publicId = getCloudinaryPublicId(user?.avatar);

    if (!publicId) return;

    const result = await deleteFromCloudinary(publicId);
    await User.findByIdAndUpdate(userId, {
      $unset: { avatar: 1 }
    })

    return result;
  }
}

const sendDeleteUserProfileCode = async (userId: string) => {
  const user = await User.findById(userId);

  if (!user) {
    throw new ApiError(404, "User was not found!")
  } else {
    const verifyCode = generateVerificationCode(8);
    const verifyCodeExpiry = new Date(Date.now() + 8 * 60 * 60 * 1000);

    user.verifyCode = verifyCode;
    user.verifyCodeExpiry = verifyCodeExpiry;

    await sendVerificationEmail(user.username, user.email, verifyCode);

    await user.save();

    return true;
  }
}

const deleteUserProfileConfirm = async (userId: string, code: string) => {
  const user = await User.findById(userId);

  if (!user || user.is_deleted) {
    throw new ApiError(404, "User was not found!");
  } else {
    if (user.verifyCode !== code) {
      throw new ApiError(400, "Invalid Code");
    } else {
      await sendDeleteAccountEmail(user.username, user.email);
      await deleteCloudinaryFolder('MERN_Auth_Template/profiles/' + userId);

      await user.deleteOne();

      return true;
    }
  }
}

export const profileService = { getUserProfile, updateUserProfile, uploadProfilePic, deleteProfilePic, sendDeleteUserProfileCode, deleteUserProfileConfirm };