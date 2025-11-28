const generateMessage = (entity: string) => ({
  notFound: `${entity} Not Found`,
  alreadyExist: `${entity} Already Exists`,
  alreadyVerified: `${entity} Already Verified`,
  invalidOTP: `Invalid OTP`,
  invalidGoogleToken: `Invalid Google Token`,
  sendOTP: `OTP Send Successfully`,
  resetPassword: `Password Reset Successfully`,
  login: `Login Successfully`,
  created: `${entity} Created Successfully`,
  updated: `${entity} Updated Successfully`,
  deleted: `${entity} Deleted Successfully`,
  failToCreate: `${entity} Fail To Create`,
  failToUpdate: `${entity} Fail To Update`,
  failToDelete: `${entity} Fail To Delete`,
});

export const MESSAGE = {
  Category: { ...generateMessage('Category') },
  Brand: { ...generateMessage('Brand') },
  Product: { ...generateMessage('Product') },
  User: { ...generateMessage('User') },
  Coupon: { ...generateMessage('Coupon') },
  Google: { ...generateMessage('Google') },
};
