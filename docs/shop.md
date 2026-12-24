# The shop

`/shop`, `/cart`, `/checkout` and `/order` sell the Uzima teas. The website only draws the
pages and remembers the cart. The **Terebra ERP** (`terebrERP`) owns prices, stock, orders,
invoices and M-Pesa, through its public `/api/shop/*` endpoints.

## Opening and closing it

A tea is on sale only when **all** of these are true:

1. The website can reach the ERP. Builds use `https://erp-system.terebra.africa`; `VITE_SHOP_API_URL`
   overrides it.
2. ERP → Settings → **Online shop open** is ticked.
3. ERP → Products → the single 60 g pack is active, **Available online**, **Cleared for sale**
   and has its **KEBS permit number**.
4. The live ERP uses production M-Pesa keys (`MPESA_ENV=production`).

**Steps 2 and 4 on their own put nothing on public sale.** While the ERP is in M-Pesa test mode it sells
only the KES 1 payment test item, which every visitor sees. But if step 2 is already done,
a tea goes on sale the moment steps 3 and 4 are true, so finish the checklist below first.

Teas that miss step 3 keep saying "Coming soon". Teas with no stock say "Out of stock".
Untick step 2 to close the shop at once; no redeploy is needed.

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

## Testing a payment on the live site

While M-Pesa is in test mode, `/shop` shows a KES 1 "Payment test" item first. To hide it, turn off "Online
shop open" in the ERP. Once live M-Pesa keys are set, only the test link in ERP → Settings shows it. Pay with your own phone. The order, payment and receipt then appear in the live ERP like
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
- [ ] Ingredients, directions and warnings for each tea. `/shop` promises "Ingredients and
      regulatory status shown on every product page", and there are no product pages yet.
- [ ] Health wording reviewed, including the working names printed on the pack artwork.

## Trying it locally

In `terebrERP`, `npm run dev:test` runs the ERP on the local database with a fake Safaricom
address, and `npm run test:shop` checks the whole flow. Point the website at it with
`VITE_SHOP_API_URL=http://localhost:3010 npm run dev`.
