const authSvc = require("./auth.service");

class AuthController {
  registerUser(req, res, next) {
    try {
      const data = authSvc.transformCreateUser(req);

      
        res.json({
            data: null,
            message: "User registered successfully",
            status: "USER_REGISTERED_SUCCESS",
            options: null
        })
    } catch (exception) {
        next(exception);
    }
  }
}

const authCtrl = new AuthController();
module.exports = authCtrl;
