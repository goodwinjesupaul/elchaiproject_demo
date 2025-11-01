const axios = require("axios");

async function getNFTListingPrice() {
  const contract = "0xb47e3cd837ddf8e4c57f05d70ab865de6e193bbb";
  const tokenId = "8480";

  const url = `https://api.opensea.io/api/v2/orders/ethereum/seaport/listings`;

  const response = await axios.get(url, {
    params: {
      asset_contract_address: contract,
      token_ids: [tokenId],
      limit: 1,
    },
    headers: {
      "X-API-KEY": "799ae026bf904087b8a1325e78a0db26",
    },
  });

  const listing = response.data.listings?.[0];
  if (!listing) {
    console.log("❌ No listing found.");
    return;
  }

  const priceEth = Number(listing.price.current.value) / 1e18;
  console.log("💰 Buy For Price:", priceEth, "ETH");
}

getNFTListingPrice();
