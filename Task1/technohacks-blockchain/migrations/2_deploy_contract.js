const SendCoin = artifacts.require("SimpleStorage");

module.exports = function (deployer) {
  deployer.deploy(SendCoin);
};
