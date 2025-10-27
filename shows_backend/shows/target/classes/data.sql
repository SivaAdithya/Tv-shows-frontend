INSERT INTO show_entity 
(show_name, show_summary, rating, seasons, average_runtime, image_url, status, genres, start_date, air_day, air_time, country, language)
VALUES
('Breaking Bad', 'A chemistry teacher turns to making meth.', 9.5, 5, 47.5, 'https://example.com/breakingbad.jpg', 'Ended', 'Crime,Drama,Thriller', '2008-01-20', 'Sunday', '21:00', 'USA', 'English'),

('Stranger Things', 'A group of kids encounter strange events in their town.', 8.8, 4, 50.0, 'https://example.com/strangerthings.jpg', 'Running', 'Drama,Fantasy,Horror', '2016-07-15', 'Friday', '20:00', 'USA', 'English'),

('Money Heist', 'A criminal mastermind leads a group to pull off heists.', 8.3, 5, 45.0, 'https://example.com/moneyheist.jpg', 'Ended', 'Action,Crime,Drama', '2017-05-02', 'Tuesday', '22:00', 'Spain', 'Spanish'),

('Game of Thrones', 'Noble families vie for control of the Iron Throne.', 9.2, 8, 55.0, 'https://example.com/got.jpg', 'Ended', 'Action,Adventure,Drama', '2011-04-17', 'Sunday', '21:00', 'USA', 'English'),

('The Witcher', 'A monster hunter struggles to find his place in a world of beasts.', 8.1, 3, 60.0, 'https://example.com/witcher.jpg', 'Running', 'Action,Adventure,Fantasy', '2019-12-20', 'Friday', '22:00', 'Poland', 'English');

INSERT INTO episode_entity (epi_name, epi_summary, rating, show_name, season, epi_number, img_url, air_date, run_time)
VALUES
('Pilot', 'Walter White starts cooking meth.', 9.1, 'Breaking Bad', 1, 1, 'https://example.com/bb_ep1.jpg', '2008-01-20', 58),
('Cat’s in the Bag...', 'Walter and Jesse face their first crisis.', 8.8, 'Breaking Bad', 1, 2, 'https://example.com/bb_ep2.jpg', '2008-01-27', 48),
('...And the Bag’s in the River', 'Walter must deal with consequences.', 8.7, 'Breaking Bad', 1, 3, 'https://example.com/bb_ep3.jpg', '2008-02-03', 47),
('Cancer Man', 'Skyler begins to suspect something.', 8.5, 'Breaking Bad', 1, 4, 'https://example.com/bb_ep4.jpg', '2008-02-10', 49),
('Gray Matter', 'Walter’s friends offer help.', 8.6, 'Breaking Bad', 1, 5, 'https://example.com/bb_ep5.jpg', '2008-02-17', 46);

INSERT INTO episode_entity (epi_name, epi_summary, rating, show_name, season, epi_number, img_url, air_date, run_time)
VALUES
('The Vanishing of Will Byers', 'Will disappears mysteriously.', 8.9, 'Stranger Things', 1, 1, 'https://example.com/st_ep1.jpg', '2016-07-15', 50),
('The Weirdo on Maple Street', 'The kids meet Eleven.', 8.8, 'Stranger Things', 1, 2, 'https://example.com/st_ep2.jpg', '2016-07-15', 49),
('Holly, Jolly', 'A new clue emerges.', 8.7, 'Stranger Things', 1, 3, 'https://example.com/st_ep3.jpg', '2016-07-15', 51),
('The Body', 'The kids make a discovery.', 8.9, 'Stranger Things', 1, 4, 'https://example.com/st_ep4.jpg', '2016-07-15', 52),
('The Upside Down', 'A final rescue mission begins.', 9.0, 'Stranger Things', 1, 5, 'https://example.com/st_ep5.jpg', '2016-07-15', 53);

INSERT INTO episode_entity (epi_name, epi_summary, rating, show_name, season, epi_number, img_url, air_date, run_time)
VALUES
('Efectuar lo acordado', 'The heist begins.', 8.7, 'Money Heist', 1, 1, 'https://example.com/mh_ep1.jpg', '2017-05-02', 47),
('Imprudencias letales', 'Tensions rise among hostages.', 8.6, 'Money Heist', 1, 2, 'https://example.com/mh_ep2.jpg', '2017-05-09', 46),
('Errar al disparar', 'An unexpected betrayal occurs.', 8.5, 'Money Heist', 1, 3, 'https://example.com/mh_ep3.jpg', '2017-05-16', 45),
('Caballo de Troya', 'Professor manipulates the police.', 8.8, 'Money Heist', 1, 4, 'https://example.com/mh_ep4.jpg', '2017-05-23', 47),
('El día de la marmota', 'A shocking twist changes everything.', 9.0, 'Money Heist', 1, 5, 'https://example.com/mh_ep5.jpg', '2017-05-30', 48);

INSERT INTO episode_entity (epi_name, epi_summary, rating, show_name, season, epi_number, img_url, air_date, run_time)
VALUES
('Winter Is Coming', 'The Starks of Winterfell are introduced.', 9.0, 'Game of Thrones', 1, 1, 'https://example.com/got_ep1.jpg', '2011-04-17', 62),
('The Kingsroad', 'Ned leaves for King’s Landing.', 8.7, 'Game of Thrones', 1, 2, 'https://example.com/got_ep2.jpg', '2011-04-24', 55),
('Lord Snow', 'Jon Snow begins training.', 8.6, 'Game of Thrones', 1, 3, 'https://example.com/got_ep3.jpg', '2011-05-01', 57),
('Cripples, Bastards, and Broken Things', 'Tyrion visits the Wall.', 8.8, 'Game of Thrones', 1, 4, 'https://example.com/got_ep4.jpg', '2011-05-08', 56),
('The Wolf and the Lion', 'Intrigue in the capital.', 9.0, 'Game of Thrones', 1, 5, 'https://example.com/got_ep5.jpg', '2011-05-15', 58);

INSERT INTO episode_entity (epi_name, epi_summary, rating, show_name, season, epi_number, img_url, air_date, run_time)
VALUES
('The End’s Beginning', 'Geralt meets Renfri.', 8.5, 'The Witcher', 1, 1, 'https://example.com/wt_ep1.jpg', '2019-12-20', 60),
('Four Marks', 'Yennefer’s transformation begins.', 8.4, 'The Witcher', 1, 2, 'https://example.com/wt_ep2.jpg', '2019-12-20', 59),
('Betrayer Moon', 'Geralt hunts a striga.', 8.7, 'The Witcher', 1, 3, 'https://example.com/wt_ep3.jpg', '2019-12-20', 58),
('Of Banquets, Bastards and Burials', 'A royal feast turns deadly.', 8.6, 'The Witcher', 1, 4, 'https://example.com/wt_ep4.jpg', '2019-12-20', 61),
('Bottled Appetites', 'A genie causes chaos.', 8.8, 'The Witcher', 1, 5, 'https://example.com/wt_ep5.jpg', '2019-12-20', 62);
