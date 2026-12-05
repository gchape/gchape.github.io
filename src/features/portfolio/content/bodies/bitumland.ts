export default `
Bitumland curates U.S. outlet deals for shoppers in Georgia. The React storefront lets shoppers browse the catalog, manage their carts, and pay in Georgian lari through Keepz.

A Python service uses LangGraph to discover deals and recheck prices. The Go API manages the catalog, carts, and checkout, using Redis for catalog search and PostgreSQL for order records. Paid orders are queued through NATS JetStream for merchant fulfillment in Telegram.

Visit the [Bitumland GitHub organization](https://github.com/bitumland) for the project repositories.`;
