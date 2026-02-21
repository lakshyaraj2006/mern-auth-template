import { Request, Response } from "express";
import { profileService } from "../services/profile.service";
import { ApiResponse } from "../utils/ApiResponse";
import { ApiError } from "../utils/ApiError";
import { asyncHandler } from "../utils/AsyncHandler";

const getUserProfile = asyncHandler(
    async (req: Request, res: Response) => {
        const result = await profileService.getUserProfile(req.user as string);

        // return the api response
        return res
            .status(200)
            .json(new ApiResponse(200, result, "Profile fetched"));
    }
)

const updateUserProfile = asyncHandler(
    async (req: Request, res: Response) => {
        const { name, handle, bio } = req.body;

        const result = await profileService.updateUserProfile(req?.user as string, { name, handle, bio });

        // return the api response
        return res
            .status(200)
            .json(new ApiResponse(200, null, "Profile updated"));
    }
)

const uploadProfilePic = asyncHandler(
    async (req: Request, res: Response) => {
        const avatarLocalPath = req.file?.path;

        if (!avatarLocalPath) {
            throw new ApiError(400, "Avatar file is required!");
        }

        const result = await profileService.uploadProfilePic(req.user as string, avatarLocalPath);

        return res
            .status(200)
            .json(new ApiResponse(200, null, "Profile Picture Uploaded"))
    }
)

const deleteProfilePic = asyncHandler(
    async (req: Request, res: Response) => {
        const result = await profileService.deleteProfilePic(req.user as string);

        return res
            .status(200)
            .json(new ApiResponse(200, null, "Profile Picture Removed"))
    }
)

const sendDeleteUserProfileCode = asyncHandler(
    async (req: Request, res: Response) => {

        const result = await profileService.sendDeleteUserProfileCode(req.user as string);

        return res
            .status(200)
            .json(new ApiResponse(200, null, "Verification code sent"));
    }
)

const deleteUserProfileConfirm = asyncHandler(
    async (req: Request, res: Response) => {
        const { code } = req.body;

        if (!code) {
            throw new ApiError(400, "Verification code required")
        }
        else {
            const result = await profileService.deleteUserProfileConfirm(req.user as string, code);

            return res
                .status(200)
                .json(new ApiResponse(200, null, "Your account has been deleted"));
        }
    }
)

export const profileController = { getUserProfile, updateUserProfile, uploadProfilePic, deleteProfilePic, sendDeleteUserProfileCode, deleteUserProfileConfirm };
