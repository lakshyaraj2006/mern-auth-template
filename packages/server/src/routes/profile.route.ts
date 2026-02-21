import { Router } from "express";
import { profileController } from "../controllers/profile.controller";
import { checkAuth, upload } from "../middlewares";

const router = Router();

router.route('/get').get(checkAuth, profileController.getUserProfile);
router.route('/update').patch(checkAuth, profileController.updateUserProfile);
router.route('/upload-avatar').post(checkAuth, upload.single('image'), profileController.uploadProfilePic);
router.route('/remove-avatar').delete(checkAuth, profileController.deleteProfilePic);
router.route('/delete-code').post(checkAuth, profileController.sendDeleteUserProfileCode);
router.route('/delete-confirm').post(checkAuth, profileController.deleteUserProfileConfirm);

export { router as profileRouter };