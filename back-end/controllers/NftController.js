require("dotenv").config();
const axios = require("axios");
const NFT = require("../models/nftModel");
const TopNFT = require("../models/topNftModel");
const TraitCategory = require("../models/traitCategoryModel");
const authorize = require("../middleware/authorize");

const FetchCollection = async (req, res) => {
  const { collection_slug } = req.body;
  const url = `https://api.opensea.io/api/v2/collections/${collection_slug}`;
  const response = await axios.get(url, {
    headers: {
      "x-api-key": process.env.OPENSEA_API_KEY,
    },
  });
  const collectionData = response.data;

  const urltraits = `https://api.opensea.io/api/v2/traits/${collection_slug}`;
  const responsetraits = await axios.get(urltraits, {
    headers: {
      "x-api-key": process.env.OPENSEA_API_KEY,
    },
  });
  const traitsData = responsetraits.data;

  await TraitCategory.findOneAndUpdate(
    { collection_slug },
    {
      collection_slug,
      traits: traitsData,
    },
    { upsert: true, new: true }
  );

  await TopNFT.findOneAndUpdate(
    { collection_slug },
    {
      collection_slug,
      nfts: [],
      collectionData,
    },
    { upsert: true, new: true }
  );
  return res.json({
    message: "Collection added successfully",
    collectionData,
  });
};
const FetchNft = async (req, res) => {
  try {
    const { collection_slug, nft_identifier } = req.body;
    const collections = await TopNFT.findOne({ collection_slug });
    const contractInfo = collections?.collectionData?.contracts?.[0];
    const { address, chain } = contractInfo;

    const urlnft = `https://api.opensea.io/api/v2/chain/${chain}/contract/${address}/nfts/${nft_identifier}`;
    const responseurlnft = await axios.get(urlnft, {
      headers: {
        "x-api-key": process.env.OPENSEA_API_KEY,
      },
    });

    const nftData = responseurlnft.data;

    const urlnftPrice = `https://api.opensea.io/api/v2/offers/collection/${collection_slug}/nfts/${nft_identifier}/best`;
    const responseurlnftPrice = await axios.get(urlnftPrice, {
      headers: {
        "x-api-key": process.env.OPENSEA_API_KEY,
      },
    });
    const priceData = responseurlnftPrice.data;
    await NFT.findOneAndUpdate(
      {
        identifier: nftData?.nft?.identifier,
        contract: nftData?.nft?.contract,
      },
      { ...nftData?.nft, ...priceData },
      { upsert: true, new: true }
    );

    return res.json({
      message: "Collection added successfully",
      priceData,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: error });
  }
};
const ListNft = async (req, res) => {
  try {
    authorize("read", "Nft");
    const { draw, start, length, search, order, columns } = req.query;

    const skip = Number(start) || 0;
    const limit = parseInt(length);
    const searchValue = search?.value?.trim() || "";

    const query = searchValue
      ? {
          $or: [
            { identifier: { $regex: searchValue, $options: "i" } },
            { collection: { $regex: searchValue, $options: "i" } },
            { contract: { $regex: searchValue, $options: "i" } },
            { chain: { $regex: searchValue, $options: "i" } },
          ],
        }
      : {};

    // Sorting
    let sort = { createdAt: -1 };
    if (order?.length && columns?.length) {
      const orderCol = order[0].column;
      const orderDir = order[0].dir;
      const orderBy = columns[orderCol]?.data;
      if (orderBy) {
        sort = { [orderBy]: orderDir === "asc" ? 1 : -1 };
      }
    }

    // Query with optional limit
    let nftQuery = NFT.find(query).skip(skip).sort(sort);
    if (limit !== -1) {
      nftQuery = nftQuery.limit(limit);
    }

    const [nftData, recordsTotal, recordsFiltered] = await Promise.all([
      nftQuery,
      NFT.countDocuments({}),
      NFT.countDocuments(query),
    ]);

    const data = nftData.map((nft, index) => ({
      checkbox: `<input type="checkbox" class="row-checkbox" value="${nft._id}">`,
      sr_no: skip + index + 1,
      _id: nft._id,
      identifier: nft.identifier,
      collection: nft.collection,
      contract: nft.contract,
      chain: nft.chain,
      action:
        req.ability && req.ability.can("update", "Nft")
          ? `<a href="/edit-nft?id=${nft._id}" class="btn btn-sm btn-info">Edit</a>`
          : "Permission denied",
    }));

    res.json({
      draw: Number(draw) || 1,
      recordsTotal,
      recordsFiltered,
      data,
    });
  } catch (err) {
    // console.error("Error:", err);
    res.status(500).json({ message: "Server Error" });
  }
};
const DeleteNft = async (req, res) => {
  const { ids } = req.body;
  await NFT.deleteMany({ _id: { $in: ids } });
  return res.json({ message: "NFT deleted successfully" });
};

module.exports = {
  FetchCollection,
  FetchNft,
  ListNft,
  DeleteNft,
};
