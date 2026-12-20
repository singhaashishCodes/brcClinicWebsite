# brcClinicWebsite

## Product Razorpay account

Product checkout uses a separate Razorpay account from care-plan payments.
Add the product account credentials to `backend/.env`:

```env
PRODUCT_RAZORPAY_KEY_ID=rzp_test_your_product_key_id
PRODUCT_RAZORPAY_KEY_SECRET=your_product_key_secret
```

Keep the key secret on the backend only. The backend returns the public key ID
to the checkout page and independently creates and verifies product orders.