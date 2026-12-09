INSERT INTO cats (
    name, age, sex, breed, color, description, personality, image_url
)
VALUES
(
    'Nyx',
    3,
    'FEMALE',
    'Nebelung',
    'Grey',
    'Gatita de pelaje gris y ojos color avellana. Tiene el pelo ligeramente alborotado.',
    'Es tímida y poco sociable. Le encanta comer y dormir, y suele refugiarse dentro de su cajita.',
    '/cat_img/nyx.jpg'
),
(
    'Oreo',
    2,
    'MALE',
    'Bombay',
    'Black',
    'Gatito de pelaje negro y ojos celestes. Tiene el pelo corto y brillante.',
    'Es curioso, aunque algo tímido al principio. Cuando gana confianza, le encanta jugar y explorar. Utiliza sus patitas y garras para investigar todo lo que encuentra.',
    '/cat_img/oreo.jpg'
),
(
    'Mjolnir',
    7,
    'MALE',
    'Maine Coon',
    'Light Grey',
    'Gatito de pelaje gris claro y ojos cafés. Tiene el pelo largo, abundante y esponjoso.',
    'Le encanta dormir y ser el centro de atención. A diferencia de muchos gatos, le gusta el agua y disfruta de la hora del baño.',
    '/cat_img/mjolnir.jpg'
),
(
    'Pickles',
    3,
    'FEMALE',
    'Domestic Shorthair',
    'Orange',
    'Gatita de pelaje naranja y ojos verdes.',
    'Es traviesa y curiosa. Le encanta recoger todo lo que encuentra y llevarlo a su canasta. Aunque tiene muchos juguetes, sus favoritos son las medias.',
    '/cat_img/pickles.jpg'
),
(
    'Mochi',
    4,
    'MALE',
    'Siamese',
    'Cream and Dark Brown',
    'Gatito de pelaje beige claro y ojos hazel. Tiene el pelo abundante y esponjoso, con orejas, el hocico y la cola de color café oscuro.',
    'Es muy glotón y siempre está pensando en comida. Le encanta comer y nunca parece estar satisfecho. Si hay comida cerca, puedes estar seguro de que será el primer en aparecer.',
    '/cat_img/mochi.jpg'
),
(
    'Duquesa',
    5,
    'FEMALE',
    'Domestic Longhair',
    'Calico',
    'Gatita de pelaje blanco, naranja y negro, con ojos café claro. Tiene el pelo corto y un patrón tricolor.',
    'Es de carácter fuerte y bastante selectiva con su compañía. No disfruta de las visitas y prefiere recibir cariño unicamente cuando ella lo busca. Tiene debilidad por el atún.',
    '/cat_img/duquesa.jpg'
),
(
    'Dumpling',
    1,
    'MALE',
    'Domestic Shorthair',
    'Orange',
    'Gatito de pelaje naranja corto y ojos café. Tiene el pelo corto y es uno de los más pequeños del grupo.',
    'Es muy dormilón y tiene un carácter un poco gruñón. Prefiere quedarse cómodamente en su camita mientras sus compañeros juegan.',
    '/cat_img/dumpling.jpg'
),
(
    'Katzy',
    2,
    'FEMALE',
    'Ragdoll',
    'White and Light Grey',
    'Gatita de pelaje blanco y ojos grises. Tiene manchas gris claro en el lomo, la cola y las orejas.',
    'Le gusta estar cerca de las personas y disfruta de su compañía. También le encanta ver televisión. De vez en cuando aparece subida en algún lugar inesperado.',
    '/cat_img/katzy.jpg'
),
(
    'Coco',
    2,
    'FEMALE',
    'Chinchilla Persian',
    'White',
    'Gatita de pelaje blanco y ojos celestes. Tiene el pelo suave y esponjoso, parecido a una pequeña nube.',
    'Disfruta mucho de las caricias, especialmente cuando le hacen cosquillas. Le gusta mantenerse limpia y no soporta estar sucia. Siempre procura tener su pelaje impecabe.',
    '/cat_img/coco.jpg'
),
(
    'Loaf',
    1,
    'MALE',
    'Persian',
    'Brown',
    'Gatito de pelaje café y ojos celestes. Tiene el pelo corto, abundante y esponjoso. Es uno de los más pequeños del grupo.',
    'Es muy dormilón y pasa gran parte del día descansando. Puede quedarse dormido en cualquier lugar e incluso ronronea mientras duerme. Le encanta su peluche de vaquita.',
    '/cat_img/loaf.jpg'
);


INSERT INTO users (
    name, email, password, role
)
VALUES (
    'LP',
    'admin@littlepaws.com',
    'admin123',
    'ADMIN'
);