
import crypto from "crypto";

const generatePNR = () => {
  return crypto.randomInt(1000000000, 10000000000).toString();
};

export default generatePNR;
