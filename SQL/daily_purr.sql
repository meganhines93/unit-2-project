CREATE DATABASE IF NOT EXISTS daily_purr;

USE daily_purr;

-- Cats
INSERT INTO cat (name, age, color, breed, personality, good_with,
                 available, gender, adoption_fee, description,
                 adoption_info, imageurl)
VALUES
    ('Nova', 11, 'Black', 'Domestic Shorthair', JSON_ARRAY('Playful', 'Curious', 'Social'), JSON_ARRAY('Children', 'Adults'), 1, 'Female', 40, 'Nova is a curious, playful and energized cat. She loves toys, climbing cat trees, and greeting visitors as soon as they walk through the door.', 'Nova would do best in a home where she can get plenty of attention, cozy places to nap, and the occasional play session.', 'https://ik.imagekit.io/bbk3azqkom/Nova.png'),
    ('Evie', 7, 'Brown & Black', 'Domestic Longhair', JSON_ARRAY('Calm', 'Affectionate', 'Gentle'), JSON_ARRAY('Dogs', 'Adults'), 1, 'Female', 50, 'Evie is a calm and affectionate girl who loves sunny windows, being brushed, and relaxing with a little catnip.', 'Evie would thrive in a quieter home with plenty of comfortable places to lounge and someone who enjoys a cuddly companion.', 'https://ik.imagekit.io/bbk3azqkom/Evie.png'),
    ('Binx', 5, 'Black & White', 'Domestic Shorthair', JSON_ARRAY('Sweet', 'Sassy', 'Food-Motivated'), JSON_ARRAY('Adults'), 1, 'Female', 60, 'Binx is the definition of a Sour Patch Kid — a little sassy one minute and incredibly sweet the next. She''s food-motivated and loves cuddling when it''s on her terms.', 'Binx is looking for a home that appreciates an independent cat with a big personality. Snacks are highly encouraged.', 'https://ik.imagekit.io/bbk3azqkom/Binx.png'),
    ('Cleo', 5, 'Black & White', 'Tuxedo', JSON_ARRAY('Sweet', 'Independent', 'Confident'), JSON_ARRAY('Cats', 'Adults'), 0, 'Female', 60, 'Cleo is a confident girl who enjoys affection but is equally happy doing her own thing. She loves finding quiet spots where she can watch everything happening around the café.', 'Cleo has found her forever family and is no longer available for adoption.', 'https://ik.imagekit.io/bbk3azqkom/Cleo.png'),
    ('Waffles', 3, 'Orange Tabby', 'Domestic Shorthair', JSON_ARRAY('Goofy', 'Outgoing', 'Playful'), JSON_ARRAY('Cats', 'Dogs', 'Children'), 1, 'Male', 60, 'Waffles is a goofy social butterfly who loves meeting new people. He is always ready to play and will do just about anything for a treat.', 'Waffles would love an active home with people or pets willing to play with him and include him in whatever they''re doing.', 'https://ik.imagekit.io/bbk3azqkom/Waffles.png'),
    ('Biscuit', 6, 'White', 'Domestic Shorthair', JSON_ARRAY('Gentle', 'Cuddly', 'Easygoing'), JSON_ARRAY('Cats', 'Children'), 1, 'Male', 50, 'Biscuit is a gentle cuddle bug who would happily spend an entire afternoon curled up beside you.', 'Biscuit would be a great match for someone looking for a relaxed companion who enjoys plenty of affection.', 'https://ik.imagekit.io/bbk3azqkom/Biscuit.png'),
    ('Theo', 0, 'Gray Tabby', 'Domestic Shorthair', JSON_ARRAY('Playful', 'Friendly', 'Energetic'), JSON_ARRAY('Cats', 'Dogs', 'Children'), 0, 'Male', 75, 'Theo is a playful kitten who loves chasing toys, wrestling with his café friends, and exploring anything new.', 'Theo has found his forever home and is no longer available for adoption.', 'https://ik.imagekit.io/bbk3azqkom/Theo.png'),
    ('Hazel', 4, 'Black, Orange & Cream', 'Tortoiseshell', JSON_ARRAY('Loyal', 'Affectionate', 'Confident'), JSON_ARRAY('Cats', 'Adults'), 0, 'Female', 60, 'Hazel forms strong bonds with her favorite people and loves being nearby once she decides you''re part of her inner circle.', 'Hazel has found her forever family and is no longer available for adoption.', 'https://ik.imagekit.io/bbk3azqkom/Hazel.png'),
    ('Murphy', 4, 'Silver & Gray', 'Maine Coon', JSON_ARRAY('Gentle', 'Goofy', 'Social'), JSON_ARRAY('Cats', 'Dogs', 'Children'), 1, 'Male', 80, 'Murphy may look like a tiny lion, but he is a total softie. He loves following people around the café, chirping for attention, and finding the biggest spot on the couch.', 'Murphy needs a home with plenty of space, regular grooming, and people who don''t mind sharing their furniture with a very large cat.', 'https://ik.imagekit.io/bbk3azqkom/Murphy.png'),
    ('Noodle', 2, 'Cream & Gray', 'Munchkin', JSON_ARRAY('Curious', 'Playful', 'Mischievous'), JSON_ARRAY('Cats', 'Children'), 1, 'Male', 75, 'Noodle has little legs and a huge personality. He loves chasing toys across the café, investigating bags, and sitting directly in the middle of whatever you are doing.', 'Noodle would love an interactive home where he gets plenty of playtime, enrichment, and attention.', 'https://ik.imagekit.io/bbk3azqkom/Noodle.png'),
    ('Luna', 5, 'Cream with Seal Points', 'Siamese', JSON_ARRAY('Talkative', 'Affectionate', 'Social'), JSON_ARRAY('Cats', 'Children'), 0, 'Female', 60, 'Luna always has something to say. She loves chatting with café guests, finding a warm lap, and making sure she is included in every conversation.', 'Luna has found her forever family and is no longer available for adoption.', 'https://ik.imagekit.io/bbk3azqkom/Luna.png'),
    ('Ziggy', 2, 'Brown Rosetted', 'Bengal', JSON_ARRAY('Energetic', 'Mischievous', 'Adventurous'), JSON_ARRAY('Cats', 'Dogs', 'Adults'), 0, 'Male', 75, 'Ziggy treats the entire café like his personal playground. He loves climbing to the highest shelves, chasing toys, and finding creative ways to get everyone''s attention.', 'Ziggy has found his forever family and is no longer available for adoption.', 'https://ik.imagekit.io/bbk3azqkom/Ziggy.png');

-- Events
INSERT INTO `event` (title, `date`, `time`, price, capacity, category, description, imageurl)
VALUES
    ('Cats & Coffee Morning', '2026-08-22', '09:00:00', '12', 15, 'Social', 'Start your morning with coffee, pastries, and plenty of cat cuddles.', 'https://ik.imagekit.io/bbk3azqkom/1.png'),
    ('Kitten Yoga', '2026-08-29', '10:00:00', '20', 12, 'Wellness', 'A beginner-friendly yoga class with some of our most playful kittens roaming the room.', 'https://ik.imagekit.io/bbk3azqkom/2.png'),
    ('Paint Your Pet Night', '2026-09-04', '18:30:00', '30', 16, 'Arts & Crafts', 'Bring a favorite photo of your pet and create your own painted portrait. Supplies included.', 'https://ik.imagekit.io/bbk3azqkom/3.png'),
    ('Purr & Pour Trivia Night', '2026-09-12', '19:00:00', '10', 24, 'Social', 'Grab a team and test your knowledge with cat-themed and general trivia while hanging out with our adoptable cats.', 'https://ik.imagekit.io/bbk3azqkom/4.png'),
    ('Saturday Adoption Party', '2026-09-19', '12:00:00', 'Free', 30, 'Adoption', 'Meet our adoptable cats, talk with rescue volunteers, and maybe meet your new best friend.', 'https://ik.imagekit.io/bbk3azqkom/5.png'),
    ('Coffee & Cat Crochet Club', '2026-09-26', '10:00:00', '8', 15, 'Arts & Crafts', 'Bring your current crochet or knitting project for a cozy morning with coffee and cats.', 'https://ik.imagekit.io/bbk3azqkom/6.png'),
    ('Black Cat Appreciation Night', '2026-10-02', '18:00:00', '10', 20, 'Special Event', 'Celebrate our black cats with themed drinks, treats, photos, and adoption specials.', 'https://ik.imagekit.io/bbk3azqkom/7.png'),
    ('Pumpkins & Purrs', '2026-10-10', '14:00:00', '18', 18, 'Seasonal', 'Paint a mini pumpkin while hanging out with the cats. Pumpkins and painting supplies are provided.', 'https://ik.imagekit.io/bbk3azqkom/8.png'),
    ('Cat Costume Halloween Party', '2026-10-24', '18:00:00', '15', 25, 'Seasonal', 'A Halloween party featuring costumes, themed drinks, games, and a cutest-costume contest.', 'https://ik.imagekit.io/bbk3azqkom/9.png'),
    ('Cat Café Book Club', '2026-11-07', '10:00:00', '8', 15, 'Social', 'Grab a coffee and join our monthly book discussion with a cat curled up nearby.', 'https://ik.imagekit.io/bbk3azqkom/10.png'),
    ('Whiskers & Watercolors', '2026-11-14', '18:00:00', '22', 16, 'Arts & Crafts', 'Spend the evening painting a cat-inspired watercolor while enjoying coffee and time with the café cats.', 'https://ik.imagekit.io/bbk3azqkom/11.png'),
    ('Friendsgiving with the Cats', '2026-11-21', '17:00:00', '18', 20, 'Seasonal', 'Celebrate Friendsgiving with seasonal treats, cozy drinks, games, and plenty of cat cuddles.', 'https://ik.imagekit.io/bbk3azqkom/12.png'),
    ('Small Business Saturday: Shop & Snuggle', '2026-11-28', '10:00:00', 'Free', 30, 'Special Event', 'Shop local gifts and cat-themed goodies while spending time with our adoptable cats.', 'https://ik.imagekit.io/bbk3azqkom/13.png'),
    ('Holiday Wreath Workshop', '2026-12-05', '14:00:00', '30', 15, 'Arts & Crafts', 'Create a festive holiday wreath while enjoying seasonal drinks and café cat company.', 'https://ik.imagekit.io/bbk3azqkom/14.png'),
    ('Cookies & Cats', '2026-12-12', '13:00:00', '18', 20, 'Seasonal', 'Decorate holiday cookies, sip hot cocoa, and spend a cozy afternoon with the cats.', 'https://ik.imagekit.io/bbk3azqkom/15.png'),
    ('Holiday Cat Photo Day', '2026-12-19', '11:00:00', '10', 25, 'Seasonal', 'Stop by for festive photos with the café cats in our holiday photo booth.', 'https://ik.imagekit.io/bbk3azqkom/16.png'),
    ('Pajamas & Purrs Movie Night', '2026-12-26', '18:00:00', '15', 20, 'Social', 'Wear your coziest pajamas for a relaxing movie night with popcorn, hot chocolate, and cats.', 'https://ik.imagekit.io/bbk3azqkom/17.png'),
    ('New Year''s Eve Meow Mixer', '2026-12-31', '19:00:00', '22', 25, 'Special Event', 'Celebrate the end of the year with mocktails, snacks, music, games, and your favorite café cats.', 'https://ik.imagekit.io/bbk3azqkom/18.png'),
    ('New Year, New Meow Yoga', '2027-01-02', '10:00:00', '20', 12, 'Wellness', 'Kick off the new year with a beginner-friendly yoga class surrounded by curious cats.', 'https://ik.imagekit.io/bbk3azqkom/19.png'),
    ('Vision Boards & Whiskers', '2027-01-09', '14:00:00', '20', 18, 'Arts & Crafts', 'Create a vision board for the new year while sipping coffee and hanging out with the cats.', 'https://ik.imagekit.io/bbk3azqkom/20.png');

-- Menu items
INSERT INTO menu_items (name, category, description, price, imageurl, available)
VALUES
    ('Espresso', 'Espresso', 'A classic shot of espresso that is bold, smooth, and full of rich flavor.', 3.00, 'https://ik.imagekit.io/bbk3azqkom/1_9fpe2fWKWN.png?updatedAt=1787098957467', 1),
    ('Americano', 'Espresso', 'Espresso combined with hot water for a smooth and balanced coffee.', 3.50, 'https://ik.imagekit.io/bbk3azqkom/2_U29CfJmqyu.png?updatedAt=1787098957156', 1),
    ('Cappuccino', 'Espresso', 'Espresso topped with steamed milk and a thick layer of creamy foam.', 4.50, 'https://ik.imagekit.io/bbk3azqkom/3_JJSSO7JMBt.png?updatedAt=1787098957380', 1),
    ('Mocha', 'Espresso', 'Espresso mixed with chocolate and steamed milk, topped with whipped cream.', 5.00, 'https://ik.imagekit.io/bbk3azqkom/4_0WT14qOY4-.png?updatedAt=1787098957101', 1),
    ('Macchiato', 'Espresso', 'A bold shot of espresso finished with a small amount of steamed milk and foam.', 4.00, 'https://ik.imagekit.io/bbk3azqkom/5_PJ4hQcFWj.png?updatedAt=1787098956957', 1),
    ('Vanilla Latte', 'Latte', 'Smooth espresso with steamed milk and sweet vanilla.', 5.00, 'https://ik.imagekit.io/bbk3azqkom/6_gy2ShQREKq.png?updatedAt=1787098957461', 1),
    ('Caramel Latte', 'Latte', 'Espresso and steamed milk with rich caramel for a sweet and creamy drink.', 5.25, 'https://ik.imagekit.io/bbk3azqkom/7_xMcYRgitv7.png?updatedAt=1787098958137', 1),
    ('Hazelnut Latte', 'Latte', 'A cozy combination of espresso, steamed milk, and nutty hazelnut.', 5.25, 'https://ik.imagekit.io/bbk3azqkom/8_p96SdRQYW.png?updatedAt=1787098957981', 1),
    ('Lavender Latte', 'Latte', 'Espresso and steamed milk with a lightly sweet and floral lavender flavor.', 5.50, 'https://ik.imagekit.io/bbk3azqkom/9_iIIZMCwJtq.png?updatedAt=1787098957961', 1),
    ('Maple Latte', 'Latte', 'Espresso and steamed milk sweetened with warm maple flavor.', 5.50, 'https://ik.imagekit.io/bbk3azqkom/10_tS0PpMHHzM.png?updatedAt=1787098956949', 1),
    ('Earl Grey', 'Tea', 'A classic black tea with smooth bergamot citrus notes.', 3.50, 'https://ik.imagekit.io/bbk3azqkom/11_vMvyCVxGE7.png?updatedAt=1787098957636', 1),
    ('Chamomile', 'Tea', 'A caffeine-free herbal tea with a gentle floral flavor.', 3.50, 'https://ik.imagekit.io/bbk3azqkom/12_xfQcseke4g.png?updatedAt=1787098956944', 1),
    ('Green Tea', 'Tea', 'A light and refreshing green tea with a smooth, delicate flavor.', 3.50, 'https://ik.imagekit.io/bbk3azqkom/13_ZQkyIzTwuR.png?updatedAt=1787098957388', 1),
    ('Peppermint Tea', 'Tea', 'A refreshing caffeine-free herbal tea with crisp peppermint flavor.', 3.50, 'https://ik.imagekit.io/bbk3azqkom/14_HSA-0GNpil.png?updatedAt=1787098958384', 1),
    ('Chai Tea', 'Tea', 'A warm black tea blended with cinnamon and aromatic spices.', 4.00, 'https://ik.imagekit.io/bbk3azqkom/15_EtPPfLa7nw.png?updatedAt=1787098957026', 1),
    ('Butter Croissant', 'Pastries', 'A buttery, flaky croissant baked until perfectly golden.', 3.75, 'https://ik.imagekit.io/bbk3azqkom/16_XguzoKA6Lj.png?updatedAt=1787098958426', 1),
    ('Chocolate Croissant', 'Pastries', 'A flaky buttery croissant filled with rich chocolate.', 4.25, 'https://ik.imagekit.io/bbk3azqkom/17_QyCfvUbqyu.png?updatedAt=1787098958430', 1),
    ('Blueberry Muffin', 'Pastries', 'A soft bakery-style muffin filled with juicy blueberries and topped with a crumb topping.', 3.75, 'https://ik.imagekit.io/bbk3azqkom/18_l1k5Ehygbw.png?updatedAt=1787098957969', 1),
    ('Cinnamon Roll', 'Pastries', 'A warm cinnamon roll covered with sweet vanilla icing.', 4.50, 'https://ik.imagekit.io/bbk3azqkom/19_TB3Z3j9ZFj.png?updatedAt=1787098958054', 1),
    ('Chocolate Chip Cookie', 'Pastries', 'A soft-baked cookie loaded with chocolate chips.', 2.75, 'https://ik.imagekit.io/bbk3azqkom/20_7fBsOLCdha.png?updatedAt=1787098958116', 1),
    ('Avocado Toast', 'Breakfast', 'Toasted sourdough topped with smashed avocado, sea salt, and red pepper flakes.', 8.50, 'https://ik.imagekit.io/bbk3azqkom/21.png?updatedAt=1787098958104', 1),
    ('Greek Yogurt Parfait', 'Breakfast', 'Creamy Greek yogurt layered with granola, strawberries, and blueberries.', 7.00, 'https://ik.imagekit.io/bbk3azqkom/22.png?updatedAt=1787098957457', 1),
    ('Bagel with Cream Cheese', 'Breakfast', 'A toasted bagel served with a generous layer of cream cheese.', 5.00, 'https://ik.imagekit.io/bbk3azqkom/1_9fpe2fWKWN.png?updatedAt=1787098957467', 1),
    ('Breakfast Burrito', 'Breakfast', 'Scrambled eggs, cheese, potatoes, and vegetables wrapped in a warm flour tortilla.', 9.00, 'https://ik.imagekit.io/bbk3azqkom/3_JJSSO7JMBt.png?updatedAt=1787098957380', 1),
    ('Pancake Stack', 'Breakfast', 'A stack of fluffy pancakes topped with butter and maple syrup.', 8.00, 'https://ik.imagekit.io/bbk3azqkom/25.png?updatedAt=1787098958409', 1),
    ('Grilled Cheese', 'Lunch', 'Melted cheddar cheese grilled between slices of golden sourdough bread.', 8.00, 'https://ik.imagekit.io/bbk3azqkom/26.png?updatedAt=1787098957174', 1),
    ('Caprese Panini', 'Lunch', 'Fresh mozzarella, tomato, basil, and pesto pressed between toasted bread.', 10.00, 'https://ik.imagekit.io/bbk3azqkom/27.png?updatedAt=1787098958456', 1),
    ('Turkey Pesto Wrap', 'Lunch', 'Turkey, pesto, lettuce, tomato, and cheese wrapped in a soft flour tortilla.', 9.50, 'https://ik.imagekit.io/bbk3azqkom/28.png?updatedAt=1787098957147', 1),
    ('Cat Cafe Salad', 'Lunch', 'Mixed greens with cucumber, tomato, carrots, croutons, and your choice of dressing.', 8.50, 'https://ik.imagekit.io/bbk3azqkom/29.png?updatedAt=1787098957556', 1),
    ('Tomato Basil Soup', 'Lunch', 'Warm and creamy tomato soup finished with fresh basil.', 6.50, 'https://ik.imagekit.io/bbk3azqkom/30.png?updatedAt=1787098957194', 1);

-- Fictional applications and reservations for testing the staff tables.
INSERT INTO adoption (
    cat_id, first_name, last_name, email, phone_number,
    street_address, city, state, zip_code,
    about_your_home, type_of_home, why_adopt, describe_your_lifestyle,
    new_cat_life, commitment_entire_life, keep_indoors,
    additional_comments, status
)
VALUES (
           (SELECT id FROM cat WHERE name = 'Nova' ORDER BY id DESC LIMIT 1), 'Jamie', 'Reed', 'jamie.reed@example.com', '314-555-0101',
    '100 Example Lane', 'St. Louis', 'MO', '63123',
    'A quiet home with sunny windows.', 'House',
    'I connected with Nova at the café.', 'I work from home most days.',
    'Nova would have toys, climbing space, and daily playtime.',
    1, 1, 'Available for a follow-up on weekends.', 'PENDING'
    );

INSERT INTO volunteer (
    first_name, last_name, email, phone_number, street_address, city, state, zip_code,
    days_available, time_available, experience, additional_information
)
VALUES ('Taylor', 'Brooks', 'taylor.brooks@example.com', '314-555-0102',
        '200 Example Lane', 'St. Louis', 'MO', '63123',
        'Saturday, Sunday', '10 AM to 2 PM',
        'I have helped care for cats at a local shelter.', 'Interested in helping at adoption events.');

INSERT INTO reservations (event_id, first_name, last_name, email, phone_number, number_of_guests)
SELECT id, 'Morgan', 'Lee', 'morgan.lee@example.com', '314-555-0103', 2
FROM `event`
WHERE title = 'Cookies & Cats' AND `date` = '2026-12-12'
ORDER BY id
    LIMIT 1;

COMMIT;