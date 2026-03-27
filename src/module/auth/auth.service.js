const bcrypt = require('bcryptjs');
const { randomStringGenerator } = require('../utils/helper');
const { Status } = require('../../config/constant.config');

class AuthService {
    transformCreateUser(req){
        try{
            const data = req.body;
            const file = req.file;
            if(file){

            }
            data.password = bcrypt.hashSync(password, 12);
            data.activationToken = randomStringGenerator(100);
            data.status = Status.INACTIVE;

            const {confirmPassword, ...mappedData} = data;

            return mappedData;
        }catch(exception){
            throw exception;
        }
    }
}

const authSvc = new AuthService();
module.exports = authSvc;
