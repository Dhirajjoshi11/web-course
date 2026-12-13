# Usability Testing Report – Mäkelän Farm Shop

**Website:** https://vectorsigma.org/briefer/peer/csp/ut16xj4az1/  
**Date:** 13 December 2026  
**Device:** Windows laptop – Google Chrome  
**Mobile testing:** Chrome DevTools, 375px viewport

## Task 1 – First Look


The homepage introduces Mäkelän Farm Shop. It explains that the shop offers fresh produce, local flavours and homemade farm products. The intended audience appears to be people interested in fresh and locally produced food.The homepage has clear navigation links: Home, About Us, Products and Contact.

## Task 2 – Practical: Find Where, When and How to Visit

**Result:** Done  
**Time:** 2 minutes

I found the following information:

- **Farm:** Mäkelän Tilapuoti
- **Contact person:** Aili Mäkelä
- **Address:** Kurikantie 412, 60800 Ilmajoki
- **Town:** Ilmajoki
- **Regular opening hours:** Monday–Friday 10:00–17:00, Saturday 10:00–14:00
- **Summer opening hours:** Monday–Saturday 09:00–19:00

The About Us page says opening hours may vary and asks visitors to check the website or contact the shop. The exact address and opening hours were available on the Products page.

## Task 3 – Choose a Product

**Result:** Done  
**Time:** 1 minute

I searched for cucumbers on the Products page.

The result showed:

- **Product:** Cucumbers
- **Price:** 4.00 €/kg
- **Category:** Vegetables
- **Availability:** In season
- **Additional information:** Organic

The product search worked and displayed the product information clearly.

## Task 4 – Contact the Shop

**Result:** Attempted – usability problems found  
**Time:** 2–3 minutes

I opened the Contact page and filled in the contact form.

I tested an invalid email address, but the form did not show an error message. I then entered `test@example.com` and wrote the message: "I need fresh vegetables."
After clicking **Save Message**, the page reloaded and the form became empty. No success or confirmation message appeared.It was unclear whether the message had been saved or sent.

## Task 5 – On a Phone

**Result:** Done  
**Time:** 2 minutes  
**Screen width:** 375px

I tested the website using Chrome DevTools at 375px width.
The navigation menu changed from horizontal to vertical. The mobile layout was readable.
I opened the About Us page, but it did not provide the exact address or opening hours. I then opened the Products page and found the address and opening hours successfully.
The mobile layout worked, but the visiting information was not consistent across pages.

---

## Usability Findings

### 1. Contact form does not validate email addresses

**Severity:** 3 – High  
**Heuristic:** Error prevention

**Evidence:** I entered an invalid email address, but the form did not display an error message.

**Impact:** Users may submit incorrect contact information without knowing that it is invalid.

**Recommendation:** Validate email addresses and display a clear error message when the format is incorrect.

### 2. No confirmation after submitting the contact form

**Severity:** 3 – High  
**Heuristic:** Visibility of system status

**Evidence:** After clicking Save Message, the page reloaded and the form became empty. No confirmation message appeared.

**Impact:** Users cannot tell whether their enquiry was saved or sent.

**Recommendation:** Display a clear confirmation message after successful submission and explain whether the message has actually been sent.

### 3. Visiting information is inconsistent between pages

**Severity:** 2 – Medium  
**Heuristic:** Consistency and standards

**Evidence:** The About Us page asks visitors to check the website or contact the shop for updated information. The Products page displays the exact address and opening hours.

**Impact:** Visitors may need to search multiple pages to find important visiting information.

**Recommendation:** Display the address and opening hours clearly on the About Us page as well.

---

## What Went Well

- The homepage clearly explains what the farm shop offers.
- The navigation links are easy to identify.
- Product search works correctly.
- Product prices and availability are visible.
- The address and opening hours are available on the Products page.
- The website is readable at a 375px mobile width.

## Overall Conclusion

Mäkelän Farm Shop has a simple layout and useful product information. The product search and mobile layout work well.However, the contact form needs better validation and confirmation messages. Visiting information should also be consistent across the website.
Improving these areas would make the website easier and more reliable for customers to use.