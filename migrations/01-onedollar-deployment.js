const OneDollar = artifacts.require("OneDollar");

module.exports = async function (deployer, network, accounts) {
  const [owner] = accounts;
  if (!owner) {
    throw new Error("No owner available: check Ganache/Truffle config");
  }
  await deployer.deploy(OneDollar, owner, {from : owner});
};
