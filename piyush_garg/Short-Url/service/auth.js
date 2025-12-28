// const sessionIdToUserMap = new Map(); // sessionId -> user
// function setUser(id, user) {
//     sessionIdToUserMap.set(id, user);
// }
// function getUser(id) {
//     return sessionIdToUserMap.get(id);
// }

// ===========JWT based auth =============
const jwt = require("jsonwebtoken");
const secret = "parubha$ecret@123";

// function setUser(user) {
//     return jwt.sign({ user }, secret);
// }
function setUser(user) {
    return jwt.sign({ 
        _id: user._id,
         email: user.email, 
 }, secret);
}
function getUser(token) {
    try {
       return jwt.verify(token, secret);
    } catch (error) {
        return null;
    }
}
module.exports = {setUser, getUser};