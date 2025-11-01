const fetch = require("node-fetch");

const query = {
  operationName: "HomePageTopMoversQuery",
  query: `
    query HomePageTopMoversQuery($category: CategoryIdentifier, $chain: ChainIdentifier) {
      collectionTopMovers(limit: 15, category: $category, chain: $chain) {
        id
        name
        isVerified
        slug
        bannerImageUrl
        featuredImageUrl
        imageUrl
        floorPrice {
          pricePerItem {
            usd
            token {
              unit
              symbol
              contractAddress
              chain {
                identifier
              }
            }
          }
        }
        stats {
          oneHour {
            sales
          }
          oneDay {
            floorPriceChange
          }
        }
      }
    }
  `,
  variables: {},
};

async function fetchTopMovers() {
  try {
    const response = await fetch("https://gql.opensea.io/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "User-Agent": "PostmanRuntime/7.44.1",
        Accept: "*/*",
        "Cache-Control": "no-cache",
        Host: "gql.opensea.io",
        "Accept-Encoding": "gzip, deflate, br",
        Connection: "keep-alive",
        Cookie:
          "__cf_bm=cewsU87Oi.Ix.4eD0yzVwjh5tmsaDsEolm8fOzyFMto-1754374445-1.0.1.1-nE.3NV8.B4evaV2aiG97DtZvUNDNehHAHxsxZfo1j8qNCB07eM61arbPV.gKTq.t3zCFZhE3s5YzSdJh8tIEydKWXG4GE53IiTFPyxytKow",
      },
      body: JSON.stringify(query),
    });

    const contentType = response.headers.get("content-type");
    if (!contentType || !contentType.includes("application/json")) {
      const text = await response.text();
      console.error("❌ Non-JSON response:");
      console.error(text);
      return;
    }

    const json = await response.json();
    console.log(JSON.stringify(json, null, 2));
  } catch (error) {
    console.error("Fetch failed:", error);
  }
}

fetchTopMovers();
