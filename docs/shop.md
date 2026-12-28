# The shop

`/shop`, `/cart`, `/checkout` and `/order` sell the Uzima teas. The shop runs on the website alone:
products and prices are in `src/data/uzima.js` and the cart is in the browser. The **Terebra ERP**
(`terebrERP`) is contacted only when a customer pays. It takes the M-Pesa payment and keeps the order,
invoice, payment and receipt.

## Putting a tea on sale

1. ERP → Products → the single 60 g pack: active, **Available online**, **Cleared for sale**, with its
   **KEBS permit number** and stock. The ERP refuses orders for anything else.
2. `src/data/uzima.js`: add `onSale: true` to the tea, then publish the website.

Until then the tea shows "On sale soon" and a waitlist link, and it cannot be added to the cart. The price is in both places. The ERP charges
**its** price, so change both together.

To stop all orders at once, untick **Online shop open** in ERP → Settings. The shop pages stay up and
checkout says the shop is closed.

## What happens to an order

1. Checkout sends the cart to the ERP, which checks stock, prices it, creates the sales order
   and invoice, holds the stock and sends the M-Pesa prompt.
2. A pop-up on the checkout page follows the payment. `/order?ref=…` shows the same thing, and the
   thank-you page once it is paid. The link is private to the customer and shows no personal details.
3. When it is paid, the ERP issues its receipt and emails it as a PDF to the address typed at
   checkout, and staff get an alert. The payment is under Payments → Website payments. The order's notes say pick-up or delivery.
   **Staff agree any delivery fee with the customer separately.**
4. Unpaid orders lose their hold after 2 hours: the next checkout, or the daily job, cancels
   them and frees the stock. A payment that arrives later lands in the unmatched queue.

The cart is kept in `sessionStorage`, because the privacy policy says the basket clears when
the session ends. Do not move it to `localStorage` without changing the policy.

## Paying to the Paybill

At checkout the customer can also pay to our Paybill (`PAYBILL` in `src/data/site.js`, and ERP → Settings) and
type the M-Pesa code, their phone and their email. Their name comes from the payment. A code pays one order only,
and **a typed code never marks an order paid by itself**: the ERP must have received that payment.

- **Paybill connected** (ERP → Settings → M-Pesa → Connect Paybill, needs the live Daraja key and secret):
  Safaricom reports every payment to the ERP, which confirms the code and emails the receipt by itself. After
  40 seconds without the payment, the customer is asked to check the code.
- If the phone request is not answered in 30 seconds, or fails, the pop-up and the order page offer the Paybill and
  a box for the code, for the same order.
- **Not connected yet:** staff confirm each code against the M-Pesa statement, under ERP → Payments → To confirm.

## Testing a payment on the live site

`/shop` shows a KES 1 "Payment test" item first, to every visitor. It takes a real KES 1. To hide it, remove
`testItem` from `shopItems` in `src/data/uzima.js` and publish. Pay with your own phone. The order, payment and receipt then appear in the live ERP like
any other, so void the test payments afterwards if they should not count in reports.

## First deployment

1. Apply the ERP migration `20261224000100_web_shop.sql` **before** deploying the ERP code.
   Saving Settings fails without it.
2. Deploy the ERP, then deploy the website.
3. Add a rate limit for `/api/shop/` by IP address in the ERP's Vercel Firewall. The code limits
   prompts per phone number, not per visitor.

## Before it opens

- [ ] Elijah agrees to the shop being on terebra.africa.
- [ ] KEBS Standardisation Mark granted, with a permit number per tea.
- [ ] TereBra's own Paybill and live Daraja keys.
- [ ] A real payment tested end to end with a staff phone, then refunded.
- [ ] Opening stock entered in the ERP.
- [ ] SMS or email sending switched on in the ERP, so receipts go out.
- [ ] Privacy policy names the ERP's database host (Supabase) and the SMS provider.
- [ ] Terms of use cover sales, delivery, returns and refunds.
- [ ] Ingredients, directions and warnings for each tea, on the pack and for customers who ask.
- [ ] Health wording reviewed, including the working names printed on the pack artwork.

## Trying it locally

In `terebrERP`, `npm run dev:test` runs the ERP on the local database with a fake Safaricom
address, and `npm run test:shop` checks the whole flow. Point the website at it with
`VITE_SHOP_API_URL=http://localhost:3010 npm run dev`.
