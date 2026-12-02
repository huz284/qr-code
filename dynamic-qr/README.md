# Dynamic QR

1. `npm install`
2. `.env.example` ko `.env.local` naam se copy karo aur apni MongoDB URI daalo
3. `npm run dev` -> http://localhost:3000

QR mein `https://tumhara-domain/r/<code>` hota hai. Ye route DB se asli link dhoondh kar redirect karta hai,
isliye link badalne par QR wahi rehta hai.

Note: localhost se bana QR sirf tumhare computer par chalega. Phone se scan karne ke liye deploy karo (Vercel etc.).
