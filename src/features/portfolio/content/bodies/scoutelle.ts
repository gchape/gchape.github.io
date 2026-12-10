export default `A pair of sneakers can look like a bargain on a U.S. outlet site. For a shopper in Georgia, the decision depends on whether the right size is still in stock and what the pair will cost after shipping and fees. Scoutelle puts those details in one place, with a storefront in Georgian and English and checkout in Georgian lari.

## How deals make it into the catalog

A Python agent uses LangGraph and Gemini to research outlet deals. It searches retailer catalogs through the Universal Commerce Protocol (UCP) and gathers evidence from reviews and forums. Labels such as *runs small* require agreement from at least three independent sources. Publishing rules weigh the discount, product quality, fit, and estimated landed cost. Once an offer is published, scheduled checks refresh prices and stock without another model call.

## What shoppers see before paying

Shoppers can filter by exact size and see an estimate in Georgian lari that includes U.S. domestic shipping, air freight, and the service fee. Scoutelle bases freight estimates on tariffs from Georgian forwarding companies. It uses the Bank of Georgia commercial exchange rate for pricing and the National Bank's official rate to flag offers approaching the customs threshold.

At checkout, the Go API saves a quote and verifies that the selected variant is still available at the expected price before opening a Keepz payment link.

## From discovery to fulfillment

After Keepz confirms payment, the API records the order and queues fulfillment in the same PostgreSQL transaction. A River worker prepares the retailer checkout and shows the operator the store total alongside the customer's quote in Telegram. The operator approves the purchase and pays on the retailer's own checkout page. Scoutelle then records the retailer's order number.

\`\`\`mermaid
flowchart TB
    accTitle: Scoutelle deal and order flow
    accDescr: A research agent publishes vetted deals to the storefront. The Go API verifies price and stock before Keepz payment. Confirmed payments queue fulfillment in PostgreSQL. An operator approves in Telegram, completes retailer checkout, and Scoutelle records the order.
    agent("LangGraph and Gemini research outlet deals") --> catalog("Storefront lists vetted offers")
    catalog --> quote("Go API rechecks price and stock")
    quote --> payment("Keepz confirms payment in GEL")
    payment --> job("PostgreSQL records the order and queues fulfillment")
    job --> review("Operator reviews the retailer total in Telegram")
    review --> retailer("Operator pays on the retailer's site")
    retailer --> record("Scoutelle records the retailer order number")
\`\`\`

## How the services fit together

The React storefront uses TanStack Router and TanStack Query. The Go API uses Redis for catalog search and carts. PostgreSQL stores orders and runs the River queue, so the checkout request can finish while the worker handles retailer fulfillment. A separate Better Auth service manages sessions and email one-time codes.`;
