# მიტანის კალკულატორი

პროგრამა ითვლის ერთი შეკვეთის მიტანის საფასურს და ბეჭდავს საბოლოო თანხას.

**წესები:** მიტანა უფასოა წევრებისთვის და იმ შეკვეთებისთვის, რომელთა ჯამი 50 ლარი ან მეტია. სხვა შემთხვევაში მიტანა ღირს 3 ლარი პლუს 0.5 ლარი ყოველ კილომეტრზე.

გაშვება: `node delivery.js`

## რა დაბეჭდა ტერმინალმა

```
Your order is 42 GEL, delivery is 6 GEL, so you pay 48 GEL.
```

## სამი სატესტო შემთხვევა

| შემთხვევა | orderTotal | distanceKm | isMember | შედეგი |
|---|---|---|---|---|
| წევრი | 20 | 10 | true | Your order is 20 GEL, delivery is 0 GEL, so you pay 20 GEL. |
| დიდი შეკვეთა | 80 | 10 | false | Your order is 80 GEL, delivery is 0 GEL, so you pay 80 GEL. |
| პატარა შეკვეთა შორს | 15 | 20 | false | Your order is 15 GEL, delivery is 13 GEL, so you pay 28 GEL. |

## შეცდომა, რომელსაც წავაწყდი

- **შეცდომის ტიპი:** ReferenceError (`ReferenceError: ordertotal is not defined`)
- **რამ გამოიწვია:** შევამოწმე, რა მოხდებოდა, სახელი შეცდომით რომ დამეწერა, და `orderTotal`-ის ნაცვლად დავწერე `ordertotal`. JavaScript დიდ და პატარა ასოებს განასხვავებს.
- **როგორ გავასწორე:** წავიკითხე შეცდომის ტექსტი, ვიპოვე ხაზი და სახელი ისევ `orderTotal`-ად შევცვალე.
