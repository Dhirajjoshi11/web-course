# Grade 5 – Additional Technology

## 1. Technology I Used

For this project, I decided to explore and use the **Web Share API**. This technology allows users to share content directly from a website using the sharing options available on their device.

I added a **Share item** button to the menu item page. When the user clicks it, they can share the product name, a short message and a link to the product page.

## 2. Where I Used It

I added this feature in:

- `app/src/pages/ItemPage.tsx`

The changes were saved in this Git commit:

- **Commit:** `8c18f08`
- **Message:** Add Web Share API to menu item page

## 3. What I Learned and One Challenge

While working on this feature, I learned that the Web Share API does not work on every browser or device.

To handle this, I added a check to see whether the browser supports sharing. If it does, the sharing options open. If it does not, the website shows a message explaining that sharing is not supported.

I also tested the feature on my computer and confirmed that the sharing window opened and displayed the product information and link correctly.

## 4. Learning Resources

I used these MDN pages to understand how the Web Share API works:

- [Web Share API – MDN](https://developer.mozilla.org/en-US/docs/Web/API/Web_Share_API)
- [Navigator.share() – MDN](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/share)

## 5. Use of AI

I used ChatGPT to help me understand the Web Share API and get guidance during implementation. I reviewed the code, tested the feature myself and made the final decisions about how it works in my project.