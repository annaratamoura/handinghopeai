import Stripe from "stripe";

export default async function handler(req, res) {
  try {
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

    // Pega o Tier selecionado no Framer (por exemplo price ID)
    const { priceId } = req.query;

    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      ui_mode: "embedded",

      line_items: [
        {
          price: priceId, // vem do Framer dinamicamente
          quantity: 1,
        },
      ],

      return_url:
        "https://handinghope.framer.website/thank-you?session_id={CHECKOUT_SESSION_ID}",
    });

    return res.status(200).json({
      clientSecret: session.client_secret,
    });
  } catch (error) {
    console.error("Stripe Session Error:", error);
    return res.status(500).json({ error: error.message });
  }
}
