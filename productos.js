/* === CONFIGURACIÓN: cambia aquí tu número (formato internacional sin +) y la moneda === */
const CONFIG={
  whatsapp:'',      // Ej: '18095551234' (código de país + número, sin + ni espacios)
  moneda:'RD$'
};

/* === PRODUCTOS ===
   id: nombre del archivo de foto en /img (id.webp)
   n: nombre · c: categoría · p: precio · pop: orden en "Más pedidos"
   s: descripción corta · d: descripción larga · u: modo de uso · k: puntos clave
   * = declaración sujeta al aviso de la FDA del pie de página */

const P=[
{id:'iasoorig',n:'Iaso Tea Original',c:'Detox',p:2200,pop:1,s:'Té de 7 hierbas naturales para una limpieza suave*.',
 d:'Infusión herbal sin cafeína, 100% natural y libre de OGM. Cada paquete trae 2 bolsitas; cada bolsita rinde medio galón de té.',
 u:['Hierve agua, añade la bolsita y deja reposar según las indicaciones del empaque.','Refrigera y toma de 1 a 3 tazas al día.','Acompaña con abundante agua.'],
 k:['Apoya la digestión*','Ayuda a una limpieza suave*','Sin cafeína']},
{id:'iasoinst',n:'Iaso Tea Instant',c:'Detox',p:2900,pop:2,s:'Los beneficios del Iaso Tea en sobres para tu botella de agua.',
 d:'Versión instantánea en sobres individuales: se disuelve en agua fría, ideal para llevar. Disponible en varios sabores según existencia.',
 u:['Mezcla un sobre en 500 ml de agua.','Agita y toma durante el día.','Indica tu sabor en la nota del pedido.'],
 k:['Práctico para llevar','Apoya la digestión*','Varios sabores']},
{id:'delgada',n:'Delgada Coffee',c:'Control de peso',p:2900,pop:3,s:'Café instantáneo premium con ganoderma, garcinia cambogia y Advantra Z.',
 d:'Café rico y robusto en 30 sobres de 2.8 g. Pensado para acompañar un plan de alimentación y actividad física*.',
 u:['Disuelve un sobre en agua caliente o fría.','Toma una vez al día, preferiblemente en la mañana.'],
 k:['Energía para tu mañana*','Apoyo al control de peso*','30 sobres']},
{id:'latin',n:'Latin Coffee',c:'Energía',p:2900,pop:15,s:'Café instantáneo premium con chaga, ganoderma y cordyceps.',
 d:'Café instantáneo de sabor intenso, infusionado con hongos funcionales: chaga, ganoderma y cordyceps.',
 u:['Disuelve un sobre en agua caliente.','Disfrútalo una vez al día, ideal en la mañana.'],
 k:['Café premium','Con hongos funcionales','Sobres individuales']},
{id:'resolution',n:'Resolution Drops',c:'Control de peso',p:2600,pop:4,s:'Gotas que apoyan el control del apetito*.',
 d:'Suplemento líquido en frasco gotero de 2 fl oz (60 ml), práctico para tu rutina diaria.',
 u:['Coloca las gotas bajo la lengua o en agua, según las indicaciones de la etiqueta.','Úsalo antes de las comidas principales.'],
 k:['Apoyo al control del apetito*','Fácil de usar','Frasco de 60 ml']},
{id:'nrg',n:'NRG',c:'Energía',p:2400,pop:5,s:'Cápsulas de energía y enfoque para todo el día*.',
 d:'30 cápsulas formuladas para darte energía y concentración en tu jornada*.',
 u:['Toma 1 cápsula en la mañana con agua.','No la tomes en la noche.'],
 k:['Energía*','Enfoque*','30 cápsulas']},
{id:'burst',n:'Nutra Burst',c:'Nutrición',p:2700,pop:6,s:'Multivitamínico líquido premium para toda la familia de la casa.',
 d:'Vitaminas y minerales en formato líquido de fácil absorción, con sabor agradable.',
 u:['Toma la porción indicada en la etiqueta una vez al día.','Agita antes de usar y refrigera después de abrir.'],
 k:['Vitaminas y minerales','Formato líquido','Uso diario']},
{id:'burstplus',n:'Nutra Burst+',c:'Nutrición',p:3000,pop:7,s:'La fórmula líquida de Nutra Burst con nutrientes adicionales.',
 d:'Versión ampliada del multivitamínico líquido para un aporte nutricional más completo.',
 u:['Toma la porción indicada una vez al día.','Agita antes de usar.'],
 k:['Fórmula ampliada','Formato líquido','Uso diario']},
{id:'matrix',n:'MatriX',c:'Nutrición',p:3200,pop:8,s:'Batido reemplazo de comida sabor vainilla.',
 d:'Mezcla para batido que puede sustituir una comida dentro de un plan balanceado.',
 u:['Mezcla una porción con agua o leche.','Úsalo como desayuno o merienda.'],
 k:['Sabor vainilla','Práctico','Reemplazo de comida']},
{id:'slimam',n:'Slim AM',c:'Control de peso',p:2600,pop:9,s:'Fórmula de mañana sabor frambuesa de la línea Slim.',
 d:'Sobres para tu rutina matutina; se combina con Slim PM.',
 u:['Disuelve un sobre en agua por la mañana.'],k:['Sabor frambuesa','Uso en la mañana','Combina con Slim PM']},
{id:'slimpm',n:'Slim PM',c:'Control de peso',p:2600,pop:10,s:'Fórmula de noche sabor frambuesa negra de la línea Slim.',
 d:'Sobres para tu rutina nocturna; se combina con Slim AM.',
 u:['Disuelve un sobre en agua por la noche.'],k:['Sabor frambuesa negra','Uso en la noche','Combina con Slim AM']},
{id:'proz',n:'ProZ',c:'Bienestar',p:2500,pop:11,s:'Prebiótico, probiótico y apoyo para dormir*.',
 d:'Fórmula que combina prebióticos y probióticos con apoyo para el descanso nocturno*.',
 u:['Toma según indicaciones de la etiqueta, en la noche.'],k:['Flora intestinal*','Descanso*','Uso nocturno']},
{id:'chaga',n:'Siberian Chaga',c:'Bienestar',p:2600,pop:12,s:'Cápsulas de hongo chaga siberiano.',
 d:'Suplemento a base de chaga, hongo tradicionalmente usado por sus antioxidantes*.',
 u:['Toma las cápsulas indicadas en la etiqueta con agua.'],k:['Antioxidantes*','Cápsulas','Uso diario']},
{id:'phyte',n:'Phyte',c:'Bienestar',p:2600,pop:13,s:'Sobres de nutrientes de origen vegetal.',
 d:'Mezcla en sobres individuales para sumar nutrientes de plantas a tu rutina.',
 u:['Mezcla un sobre en agua según la etiqueta.'],k:['Origen vegetal','Sobres individuales','Uso diario']},
{id:'techui',n:'Techui',c:'Bienestar',p:2500,pop:14,s:'Fórmula herbal en cápsulas de la línea TLC.',
 d:'Suplemento herbal en cápsulas para complementar tu rutina de bienestar.',
 u:['Toma según las indicaciones de la etiqueta.'],k:['Herbal','Cápsulas','Uso diario']}
];

/* === KITS === inc: ids de los productos incluidos · p: precio del kit */
const K=[
{id:'kit-reductor',n:'Kit Reductor',img:'kit-reductor',inc:['iasoorig','nrg','resolution'],p:6300,s:'Detox suave, energía y control del apetito para arrancar tu plan*.'},
{id:'kit-life',n:'Kit Life Changer',img:'kit-life',inc:['resolution','delgada','iasoorig'],p:6900,s:'Café Delgada en la mañana, Iaso Tea y Resolution: el trío más pedido.'},
{id:'kit-energia',n:'Kit Energía Total',img:'estilo',inc:['iasoinst','nrg','burstplus'],p:7600,s:'Iaso Instant para llevar, NRG y Nutra Burst+ para tu día activo.'}
];
