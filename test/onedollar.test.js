const OneDollar = artifacts.require("OneDollar");

contract("OneDollar", (accounts) => {
  it("should credit NFT to a specific account", async () => {
    const onedollarinstance = await OneDollar.deployed();
    const accountAddress = accounts[1];
    const trx = await onedollarinstance.safeMint(accountAddress);
    const [log] = trx.logs || []
    assert.equal(log.event, "Transfer", "Event isnot the transfer event");
    assert.equal(
      await onedollarinstance.ownerOf(0),
      accountAddress,
      "Owner of token 1 is not equal to " + accountAddress
    );
  });
});
