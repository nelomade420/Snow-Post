# Snow-Post

**Snow Post** is a collaboration platform for creators, called Snowies, and brands. Verified brands can privately invite Snowies to giveaway, sponsorship, and collaboration campaigns, and both sides keep a clear record from invitation through completion. Each Snowie is represented by a penguin avatar called PenDuin.

## Cover

The first screen keeps the quiet cover:

- Snow Post
- 雪中送信
- 一站式品牌合作平台

Use the two color circles to switch the deep blue and light blue themes. **進入平台** opens the first web version. The cover uses the 雪鎮郵局 post-office mark. The 胖墩（PenDuin） introduction shows Game Boy Advance style male and female penguins. The home page introduces 雪鎮郵局, 胖墩（PenDuin）, and 雪兒（Snowie）. Register uses two identity buttons labeled 雪兒 and 商家.

## First web version

This folder is a static site. There is no backend yet. The browser keeps **sample data** in `localStorage`, and the pages label that data as 示範資料.

Serve the folder:

```sh
python3 -m http.server 8000
```

Sample accounts, password `snowpost`:

- Snowie: `snowie@snowpost.sample`
- Snowie waiting for review: `review@snowpost.sample`
- Verified merchant: `brand@snowpost.sample`
- Unverified merchant: `newbrand@snowpost.sample`
- Staff: `staff@snowpost.sample`

The first version includes register and login, Snowie profile review, merchant verification, staff review, private campaigns and invites, messages, collaboration progress, and notifications. It does not include payments, a public campaign marketplace, or native apps.
