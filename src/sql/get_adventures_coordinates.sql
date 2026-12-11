select a.adventure_id, c.city_name, c.latitude, c.longitude
from adventure as a
inner join city as c on a.city_id = c.city_id;