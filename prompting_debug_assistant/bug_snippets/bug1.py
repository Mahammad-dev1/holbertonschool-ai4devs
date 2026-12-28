def calculate_discount(price, discount_percent):
    if price < 0 or discount_percent < 0:
        raise ValueError("Values must be non-negative")

    discount_amount = price * (discount_percent / 100)
    final_price = price - discount_amount

    if final_price < 0
        final_price = 0

    return round(final_price, 2)


prices = [100, 250, 49.99, 15]
for item_price in prices:
    discounted = calculate_discount(item_price, 20)
    print(f"Original: {item_price} -> Discounted: {discounted}")
