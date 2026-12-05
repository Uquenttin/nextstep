# Genera app/catalogo-7.json: cursos de lectura adaptados de libros de OpenStax (Rice University).
# Solo guarda la estructura (capítulos -> fases, secciones -> lecciones); el texto, las figuras y los ejercicios
# de cada lección los descarga y adapta la app al abrirla (app/openstax.js) desde el repositorio público de OpenStax.
# Uso: python3 scripts/openstax.py
import json, re, sys, urllib.request, urllib.parse, concurrent.futures as cf, xml.etree.ElementTree as ET, os

RAW = 'https://raw.githubusercontent.com/openstax/{repo}/main/{path}'
NS = {'col': 'http://cnx.rice.edu/collxml', 'md': 'http://cnx.rice.edu/mdml', 'c': 'http://cnx.rice.edu/cnxml'}

# repo, slug, id, categoría, subcategoría, nivel, idioma, título en NextStep, descripción, temas, portada
LIBROS = [
 ('osbooks-prealgebra-bundle', 'prealgebra-2e', 'os-prealgebra', 'Matemáticas', 'Aritmética y prealgebra', 'Principiante', 'en', 'Prealgebra (ESO)',
  'Números enteros, fracciones, decimales, porcentajes, proporciones y primeras ecuaciones, con cientos de ejercicios resueltos. Nivel de 1.º-2.º de ESO.',
  'Números enteros;Lenguaje del álgebra;Fracciones;Decimales;Porcentajes;Ecuaciones;Geometría;Polinomios;Gráficas'),
 ('osbooks-prealgebra-bundle', 'elementary-algebra-2e', 'os-algebra-elemental', 'Matemáticas', 'Álgebra', 'Principiante', 'en', 'Elementary Algebra (3.º-4.º ESO)',
  'Ecuaciones e inecuaciones, rectas y sistemas, polinomios, factorización, expresiones racionales, raíces y ecuaciones de segundo grado.',
  'Ecuaciones lineales;Inecuaciones;Gráficas de rectas;Sistemas;Polinomios;Factorización;Expresiones racionales;Raíces;Ecuaciones cuadráticas'),
 ('osbooks-prealgebra-bundle', 'intermediate-algebra-2e', 'os-algebra-intermedia', 'Matemáticas', 'Álgebra', 'Intermedio', 'en', 'Intermediate Algebra (Bachillerato)',
  'Funciones, expresiones racionales y radicales, ecuaciones cuadráticas, exponenciales y logaritmos, cónicas y sucesiones.',
  'Funciones;Racionales;Radicales;Cuadráticas;Exponenciales;Logaritmos;Cónicas;Sucesiones'),
 ('osbooks-college-algebra-bundle', 'college-algebra-2e', 'os-college-algebra', 'Matemáticas', 'Álgebra', 'Intermedio', 'en', 'College Algebra',
  'Álgebra de nivel universitario: funciones, polinomios, exponenciales y logaritmos, sistemas, matrices, cónicas y probabilidad.',
  'Funciones;Polinomios;Exponenciales;Logaritmos;Sistemas;Matrices;Cónicas;Sucesiones;Probabilidad'),
 ('osbooks-college-algebra-bundle', 'precalculus-2e', 'os-precalculus', 'Matemáticas', 'Precálculo', 'Intermedio', 'en', 'Precalculus',
  'Todo lo necesario antes del cálculo: funciones, trigonometría, vectores, cónicas, sucesiones y una introducción a los límites.',
  'Funciones;Polinomios;Exponenciales;Trigonometría;Identidades;Vectores;Cónicas;Límites'),
 ('osbooks-precalculo', 'precálculo-2ed', 'os-precalculo', 'Matemáticas', 'Precálculo', 'Intermedio', 'es', 'Precálculo',
  'Funciones, polinomios, exponenciales y logaritmos, trigonometría, vectores, cónicas e introducción a los límites, en español.',
  'Funciones;Polinomios;Exponenciales;Trigonometría;Identidades;Vectores;Cónicas;Límites'),
 ('osbooks-calculus-bundle', 'calculus-volume-1', 'os-calculus-1', 'Matemáticas', 'Cálculo', 'Avanzado', 'en', 'Calculus Volume 1',
  'Límites, derivadas y sus aplicaciones, e integrales: el primer curso de cálculo universitario.', 'Límites;Derivadas;Aplicaciones de la derivada;Integrales;Aplicaciones de la integral'),
 ('osbooks-calculus-bundle', 'calculus-volume-2', 'os-calculus-2', 'Matemáticas', 'Cálculo', 'Avanzado', 'en', 'Calculus Volume 2',
  'Técnicas de integración, ecuaciones diferenciales, series de potencias, ecuaciones paramétricas y coordenadas polares.', 'Integración;Ecuaciones diferenciales;Series;Paramétricas;Polares'),
 ('osbooks-calculus-bundle', 'calculus-volume-3', 'os-calculus-3', 'Matemáticas', 'Cálculo', 'Experto', 'en', 'Calculus Volume 3',
  'Cálculo multivariable: vectores en el espacio, derivadas parciales, integrales múltiples y cálculo vectorial.', 'Vectores;Funciones vectoriales;Derivadas parciales;Integrales múltiples;Cálculo vectorial'),
 ('osbooks-calculo-bundle', 'cálculo-volumen-1', 'os-calculo-1', 'Matemáticas', 'Cálculo', 'Avanzado', 'es', 'Cálculo, volumen 1',
  'Límites, derivadas y sus aplicaciones, e integrales: el primer curso de cálculo universitario, en español.', 'Límites;Derivadas;Aplicaciones de la derivada;Integrales'),
 ('osbooks-calculo-bundle', 'cálculo-volumen-2', 'os-calculo-2', 'Matemáticas', 'Cálculo', 'Avanzado', 'es', 'Cálculo, volumen 2',
  'Técnicas de integración, ecuaciones diferenciales, series, ecuaciones paramétricas y coordenadas polares, en español.', 'Integración;Ecuaciones diferenciales;Series;Polares'),
 ('osbooks-calculo-bundle', 'cálculo-volumen-3', 'os-calculo-3', 'Matemáticas', 'Cálculo', 'Experto', 'es', 'Cálculo, volumen 3',
  'Cálculo multivariable en español: vectores, derivadas parciales, integrales múltiples y cálculo vectorial.', 'Vectores;Derivadas parciales;Integrales múltiples;Cálculo vectorial'),
 ('osbooks-introductory-statistics-bundle', 'introductory-statistics-2e', 'os-statistics', 'Matemáticas', 'Estadística', 'Intermedio', 'en', 'Introductory Statistics',
  'Estadística descriptiva, probabilidad, distribuciones, intervalos de confianza, contrastes de hipótesis y regresión.', 'Estadística descriptiva;Probabilidad;Distribuciones;Intervalos de confianza;Contrastes;Regresión'),
 ('osbooks-introduccion-estadistica-bundle', 'introducción-estadística', 'os-estadistica', 'Matemáticas', 'Estadística', 'Intermedio', 'es', 'Introducción a la estadística',
  'Estadística descriptiva, probabilidad, distribuciones, intervalos de confianza, contrastes de hipótesis y regresión, en español.', 'Estadística descriptiva;Probabilidad;Distribuciones;Intervalos;Contrastes;Regresión'),
 ('osbooks-contemporary-mathematics', 'contemporary-mathematics', 'os-contemporary-math', 'Matemáticas', 'Matemáticas para la vida', 'Principiante', 'en', 'Contemporary Mathematics',
  'Lógica, conjuntos, sistemas de numeración, finanzas personales, grafos, votaciones, estadística y matemáticas de la vida diaria.', 'Conjuntos;Lógica;Numeración;Finanzas;Grafos;Probabilidad;Estadística'),
 ('osbooks-physics', 'physics', 'os-physics', 'Ciencias', 'Física', 'Principiante', 'en', 'Physics (high school)',
  'Física de instituto: movimiento, fuerzas, energía, ondas, electricidad, magnetismo y física moderna.', 'Movimiento;Fuerzas;Energía;Ondas;Electricidad;Magnetismo;Física moderna'),
 ('osbooks-university-physics-bundle', 'university-physics-volume-1', 'os-uphysics-1', 'Ciencias', 'Física', 'Avanzado', 'en', 'University Physics Volume 1',
  'Mecánica, ondas y termodinámica de nivel universitario.', 'Cinemática;Leyes de Newton;Energía;Momento;Rotación;Gravitación;Fluidos;Ondas;Termodinámica'),
 ('osbooks-university-physics-bundle', 'university-physics-volume-2', 'os-uphysics-2', 'Ciencias', 'Física', 'Avanzado', 'en', 'University Physics Volume 2',
  'Termodinámica, electricidad y magnetismo de nivel universitario.', 'Termodinámica;Electrostática;Circuitos;Magnetismo;Inducción'),
 ('osbooks-university-physics-bundle', 'university-physics-volume-3', 'os-uphysics-3', 'Ciencias', 'Física', 'Experto', 'en', 'University Physics Volume 3',
  'Óptica, relatividad y física cuántica, atómica, nuclear y de partículas.', 'Óptica;Relatividad;Cuántica;Átomos;Núcleo;Partículas'),
 ('osbooks-fisica-universitaria-bundle', 'física-universitaria-volumen-1', 'os-fisica-1', 'Ciencias', 'Física', 'Avanzado', 'es', 'Física universitaria, volumen 1',
  'Mecánica, ondas y termodinámica de nivel universitario, en español.', 'Cinemática;Leyes de Newton;Energía;Rotación;Gravitación;Ondas'),
 ('osbooks-fisica-universitaria-bundle', 'física-universitaria-volumen-2', 'os-fisica-2', 'Ciencias', 'Física', 'Avanzado', 'es', 'Física universitaria, volumen 2',
  'Termodinámica, electricidad y magnetismo de nivel universitario, en español.', 'Termodinámica;Electrostática;Circuitos;Magnetismo'),
 ('osbooks-fisica-universitaria-bundle', 'física-universitaria-volumen-3', 'os-fisica-3', 'Ciencias', 'Física', 'Experto', 'es', 'Física universitaria, volumen 3',
  'Óptica, relatividad y física moderna, en español.', 'Óptica;Relatividad;Cuántica;Núcleo'),
 ('osbooks-chemistry-bundle', 'chemistry-2e', 'os-chemistry', 'Ciencias', 'Química', 'Intermedio', 'en', 'Chemistry',
  'Química general: materia, átomos, enlaces, estequiometría, gases, termoquímica, equilibrio, ácidos y bases y química orgánica.', 'Átomos;Enlaces;Estequiometría;Gases;Termoquímica;Equilibrio;Ácidos y bases'),
 ('osbooks-quimica-bundle', 'química-2ed', 'os-quimica', 'Ciencias', 'Química', 'Intermedio', 'es', 'Química',
  'Química general en español: materia, átomos, enlaces, estequiometría, gases, equilibrio, ácidos y bases.', 'Átomos;Enlaces;Estequiometría;Gases;Equilibrio;Ácidos y bases'),
 ('osbooks-biology-bundle', 'concepts-biology', 'os-concepts-biology', 'Ciencias', 'Biología', 'Principiante', 'en', 'Concepts of Biology',
  'Biología para empezar: la célula, el metabolismo, la genética, la evolución, la biodiversidad y la ecología.', 'Célula;Metabolismo;Genética;Evolución;Biodiversidad;Ecología'),
 ('osbooks-biology-bundle', 'biology-2e', 'os-biology', 'Ciencias', 'Biología', 'Avanzado', 'en', 'Biology',
  'Biología universitaria completa: química de la vida, célula, genética, evolución, diversidad, plantas, animales y ecología.', 'Química de la vida;Célula;Genética;Evolución;Plantas;Animales;Ecología'),
 ('osbooks-astronomy', 'astronomy-2e', 'os-astronomy', 'Ciencias', 'Astronomía', 'Intermedio', 'en', 'Astronomy',
  'El cielo, la gravedad, la luz, el sistema solar, las estrellas, las galaxias y la cosmología.', 'Cielo;Gravedad;Luz;Sistema solar;Estrellas;Galaxias;Cosmología'),
 ('osbooks-anatomy-physiology', 'anatomy-and-physiology-2e', 'os-anatomy', 'Ciencias', 'Anatomía y fisiología', 'Avanzado', 'en', 'Anatomy and Physiology',
  'El cuerpo humano sistema a sistema: tejidos, huesos, músculos, sistema nervioso, corazón, respiración, digestión y más.', 'Tejidos;Huesos;Músculos;Sistema nervioso;Corazón;Respiración;Digestión'),
 ('osbooks-microbiology', 'microbiology', 'os-microbiology', 'Ciencias', 'Microbiología', 'Avanzado', 'en', 'Microbiology',
  'Bacterias, virus y hongos: estructura, metabolismo, genética microbiana, inmunidad y enfermedades.', 'Microorganismos;Metabolismo;Genética;Inmunidad;Enfermedades'),
 ('osbooks-psychology', 'psychology-2e', 'os-psychology', 'Ciencias', 'Psicología', 'Principiante', 'en', 'Psychology',
  'Introducción a la psicología: cerebro, percepción, memoria, aprendizaje, desarrollo, personalidad y salud mental.', 'Cerebro;Percepción;Memoria;Aprendizaje;Desarrollo;Personalidad'),
 ('osbooks-us-history', 'us-history', 'os-us-history', 'Historia', 'Historia de Estados Unidos', 'Intermedio', 'en', 'U.S. History',
  'La historia de Estados Unidos desde los pueblos originarios hasta el siglo XXI.', 'Época colonial;Independencia;Guerra civil;Industrialización;Guerras mundiales;Guerra fría'),
 ('osbooks-world-history', 'world-history-volume-1', 'os-world-history-1', 'Historia', 'Historia del mundo', 'Intermedio', 'en', 'World History Volume 1 (to 1500)',
  'Historia del mundo desde la prehistoria hasta 1500: primeras civilizaciones, imperios clásicos y edad media.', 'Prehistoria;Primeras civilizaciones;Antigüedad clásica;Edad Media'),
 ('osbooks-world-history', 'world-history-volume-2', 'os-world-history-2', 'Historia', 'Historia del mundo', 'Intermedio', 'en', 'World History Volume 2 (from 1400)',
  'Historia del mundo desde 1400: exploraciones, revoluciones, imperialismo, guerras mundiales y mundo actual.', 'Exploraciones;Revoluciones;Imperialismo;Guerras mundiales;Mundo actual'),
 ('osbooks-introduction-python-programming', 'introduction-python-programming', 'os-python', 'Programación', 'Python', 'Principiante', 'en', 'Introduction to Python Programming',
  'Python desde cero: variables, expresiones, decisiones, bucles, funciones, listas, diccionarios, clases, archivos y recursión.', 'Variables;Decisiones;Bucles;Funciones;Listas;Diccionarios;Clases;Archivos'),
 ('osbooks-data-science', 'principles-data-science', 'os-data-science', 'Programación', 'Ciencia de datos', 'Intermedio', 'en', 'Principles of Data Science',
  'Recogida y limpieza de datos, estadística, regresión, aprendizaje automático, redes neuronales, visualización y ética.', 'Datos;Estadística;Regresión;Aprendizaje automático;Visualización;Ética'),
]

# Portadas: fotografías e ilustraciones de Wikimedia Commons con licencia libre (autor y licencia en imgCred)
IMG = {'calc': ('https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Vector_calculus_in_Haiti.jpg/960px-Vector_calculus_in_Haiti.jpg', 'Todd Huffman', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Vector_calculus_in_Haiti.jpg'), 'pure': ('https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Pure-mathematics-formul%C3%A6-blackboard.jpg/960px-Pure-mathematics-formul%C3%A6-blackboard.jpg', 'Wallpoper', 'Dominio público', 'https://commons.wikimedia.org/wiki/File:Pure-mathematics-formul%C3%A6-blackboard.jpg'), 'math01': ('https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Math01.jpg/960px-Math01.jpg', 'MathKnight', 'CC BY 2.5', 'https://commons.wikimedia.org/wiki/File:Math01.jpg'), 'stat': ('https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Histogram_of_incoming_links_for_English_Wikipedia_articles%2C_January_2009.jpg/960px-Histogram_of_incoming_links_for_English_Wikipedia_articles%2C_January_2009.jpg', 'Ragesoss', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Histogram_of_incoming_links_for_English_Wikipedia_articles,_January_2009.jpg'), 'abaco': ('https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Abacus_actually_in_use_at_kimono_shop_in_Otaru.jpg/960px-Abacus_actually_in_use_at_kimono_shop_in_Otaru.jpg', 'Syced', 'CC0', 'https://commons.wikimedia.org/wiki/File:Abacus_actually_in_use_at_kimono_shop_in_Otaru.jpg'), 'fis': ('https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Newton%27s_Cradle_%2815221366308%29.jpg/960px-Newton%27s_Cradle_%2815221366308%29.jpg', 'Sheila Sund', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Newton%27s_Cradle_(15221366308).jpg'), 'pend': ('https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Chaos_Theory_%26_Double_Pendulum_-_1.jpg/960px-Chaos_Theory_%26_Double_Pendulum_-_1.jpg', 'Cristian V.', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chaos_Theory_%26_Double_Pendulum_-_1.jpg'), 'qui': ('https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Vintage_laboratory_glassware.jpg/960px-Vintage_laboratory_glassware.jpg', 'LukaszKatlewa', 'CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:Vintage_laboratory_glassware.jpg'), 'bio': ('https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Bryum_capillare_leaf_cells.jpg/960px-Bryum_capillare_leaf_cells.jpg', 'Des Callaghan', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Bryum_capillare_leaf_cells.jpg'), 'anat': ('https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/Illustration_of_a_human_skeleton_Wellcome_L0064438.jpg/960px-Illustration_of_a_human_skeleton_Wellcome_L0064438.jpg', 'Wellcome Collection', 'CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:Illustration_of_a_human_skeleton_Wellcome_L0064438.jpg'), 'micro': ('https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/US_Navy_020913-N-3986D-001_Growing_bacteria_in_a_petri_dish.jpg/960px-US_Navy_020913-N-3986D-001_Growing_bacteria_in_a_petri_dish.jpg', 'U.S. Navy', 'Dominio público', 'https://commons.wikimedia.org/wiki/File:US_Navy_020913-N-3986D-001_Growing_bacteria_in_a_petri_dish.jpg'), 'psi': ('https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Principles_of_Psychology_%28James%29_v1_p35.png/960px-Principles_of_Psychology_%28James%29_v1_p35.png', 'William James', 'Dominio público', 'https://commons.wikimedia.org/wiki/File:Principles_of_Psychology_(James)_v1_p35.png'), 'ush': ('https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Declaration_of_Independence_%281819%29%2C_by_John_Trumbull.jpg/960px-Declaration_of_Independence_%281819%29%2C_by_John_Trumbull.jpg', 'John Trumbull', 'Dominio público', 'https://commons.wikimedia.org/wiki/File:Declaration_of_Independence_(1819),_by_John_Trumbull.jpg'), 'ds': ('https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/50_years_of_data_visualization_%28black%29.png/960px-50_years_of_data_visualization_%28black%29.png', 'Jose Berengueres', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:50_years_of_data_visualization_(black).png')}
PORTADA = {'os-prealgebra': 'math01', 'os-algebra-elemental': 'pure', 'os-algebra-intermedia': 'pure', 'os-college-algebra': 'pure', 'os-precalculus': 'calc', 'os-precalculo': 'calc', 'os-calculus-1': 'calc', 'os-calculus-2': 'calc', 'os-calculus-3': 'calc', 'os-calculo-1': 'calc', 'os-calculo-2': 'calc', 'os-calculo-3': 'calc', 'os-statistics': 'stat', 'os-estadistica': 'stat', 'os-contemporary-math': 'abaco', 'os-physics': 'fis', 'os-uphysics-1': 'pend', 'os-uphysics-2': 'pend', 'os-uphysics-3': 'pend', 'os-fisica-1': 'pend', 'os-fisica-2': 'pend', 'os-fisica-3': 'pend', 'os-chemistry': 'qui', 'os-quimica': 'qui', 'os-concepts-biology': 'bio', 'os-biology': 'bio', 'os-anatomy': 'anat', 'os-microbiology': 'micro', 'os-psychology': 'psi', 'os-us-history': 'ush', 'os-data-science': 'ds'}

def get(url, binary=False):
    for _ in range(4):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': 'nextstep'}), timeout=40) as r:
                d = r.read(); return d if binary else d.decode('utf8')
        except Exception as e:
            err = e
    raise err

def titulo_modulo(repo, mid):
    x = get(RAW.format(repo=repo, path=f'modules/{mid}/index.cnxml'))
    t = re.search(r'<title>(.*?)</title>', x, re.S)
    clase = re.search(r'<document[^>]*class="([^"]*)"', x)
    ej = len(re.findall(r'<solution[ >]', x))
    t = re.sub(r'<[^>]+>', '', t.group(1)).strip() if t else mid
    return mid, t, (clase.group(1) if clase else ''), ej

def libro(repo, slug):
    col = get(RAW.format(repo=repo, path='collections/' + urllib.parse.quote(slug) + '.collection.xml'))
    root = ET.fromstring(col)
    lic = root.find('.//md:license', NS)
    fases = []
    def recorre(node, pref):
        for sub in node.findall('col:subcollection', NS):
            tt = sub.find('md:title', NS); tt = ''.join(tt.itertext()).strip() if tt is not None else ''
            cont = sub.find('col:content', NS)
            directos = [m.get('document') for m in cont.findall('col:module', NS)]
            if directos:
                fases.append({'t': tt, 'mods': directos})
            recorre(cont, tt)
    recorre(root.find('col:content', NS), '')
    return ((lic.text or '').strip() if lic is not None else ''), (lic.get('url') if lic is not None else ''), fases

def lic_corta(t):
    t = t.lower()
    if '/by-nc-sa/' in t: return 'CC BY-NC-SA 4.0'
    if '/by-nc/' in t: return 'CC BY-NC 4.0'
    if '/by-sa/' in t: return 'CC BY-SA 4.0'
    if 'noncommercial' in t or 'no comercial' in t or 'nocomercial' in t:
        return 'CC BY-NC-SA 4.0' if 'sharealike' in t or 'compartir' in t else 'CC BY-NC 4.0'
    return 'CC BY 4.0'

def main():
    sal = []
    for repo, slug, cid, cat, sub, nivel, lang, t, desc, temas in LIBROS:
        try:
            lic, licurl, fases = libro(repo, slug)
        except Exception as e:
            print('!!', slug, e); continue
        todos = [m for f in fases for m in f['mods']]
        with cf.ThreadPoolExecutor(24) as ex:
            info = {m: (tt, cl, n) for m, tt, cl, n in ex.map(lambda m: titulo_modulo(repo, m), todos)}
        F = []
        for f in fases:
            lec = []
            for m in f['mods']:
                tt, cl, n = info[m]
                if 'introduction' in cl and n == 0:  # portada del capítulo sin contenido que practicar
                    continue
                lec.append({'t': tt, 'os': m, 'dur': 0})
            if lec:
                F.append({'t': re.sub(r'<[^>]+>', '', f['t']), 'lec': lec})
        con = sum(1 for f in F for l in f['lec'] if info[l['os']][2] > 0); tot = sum(len(f['lec']) for f in F)
        if not tot or con / tot < 0.5:
            print('-- sin ejercicios suficientes:', cid, con, '/', tot); continue
        url = f'https://openstax.org/details/books/{urllib.parse.quote(slug)}'
        c = {'id': cid, 't': t, 'autor': 'OpenStax (Rice University)', 'autorUrl': 'https://x.com/OpenStax', 'autorRed': 'X',
             'cat': cat, 'sub': sub, 'lang': lang, 'nivel': nivel, 'tipo': 'texto', 'lic': lic_corta(licurl + ' ' + lic), 'licUrl': licurl,
             'fuente': url, 'fuenteT': 'OpenStax', 'os': {'repo': repo, 'slug': slug}, 'desc': desc + ' Adaptado del libro libre de OpenStax.',
             'temas': temas.split(';'), 'fases': F, 'dur': 0}
        if cid in PORTADA:
            im = IMG[PORTADA[cid]]; c['img'] = im[0]; c['imgCred'] = {'autor': im[1], 'lic': im[2], 'fuente': im[3]}
        sal.append(c)
        print(cid, len(F), 'fases', sum(len(f['lec']) for f in F), 'lecciones', c['lic'])
    out = os.path.join(os.path.dirname(__file__), '..', 'app', 'catalogo-7.json')
    json.dump({'version': 1, 'cursos': sal}, open(out, 'w'), ensure_ascii=False, separators=(',', ':'))
    print('->', out, os.path.getsize(out), 'bytes')

if __name__ == '__main__':
    main()
