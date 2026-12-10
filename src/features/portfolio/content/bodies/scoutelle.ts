export default `
Scoutelle helps shoppers in Georgia find deals from U.S. outlets. The storefront is available in Georgian and English. Shoppers can filter by size, see estimated shipping costs, and pay in Georgian lari through Keepz.

A Python agent uses LangGraph, Gemini, and the Universal Commerce Protocol (UCP) to find deals and research products. The Go API uses Redis for catalog search and carts, while PostgreSQL stores orders and backs the River job queue.

Before starting payment, the API rechecks the retailer's price and stock. Once Keepz confirms payment, a worker prepares the retailer checkout and sends it to an operator for approval in Telegram.
`;
