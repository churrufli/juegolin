import { Linking, ScrollView, StyleSheet, Text, View } from 'react-native';
import { GAMES } from '../domain/catalog';
import { KOFI_URL } from '../domain/donaciones';
import { Button, IconButton, Screen, useStyles } from '../ui/components';
import { Icon } from '../ui/icons';
import { brand, gutter, radius, space, type Theme } from '../ui/theme';
import { popOverlay } from '../ui/uiStore';

const ON_YELLOW = '#2B2724';

/** Invítame a un café: quién hace Juegolín y por qué ayuda una donación. El botón abre Ko-fi en el navegador. */
export function SupportScreen() {
  const s = useStyles(makeStyles);
  const donate = () => void Linking.openURL(KOFI_URL).catch(() => undefined);
  return (
    <Screen edges={['top', 'bottom']}>
      <View style={s.topBar}>
        <IconButton icon="back" label="Volver" onPress={popOverlay} />
      </View>
      <ScrollView contentContainerStyle={s.body}>
        <View style={s.hero}>
          <View style={s.cup} accessible={false}>
            <Icon name="coffee" size={72} color={ON_YELLOW} />
          </View>
          <Text style={s.overline}>Invítame a un café</Text>
          <Text style={s.title} accessibilityRole="header">
            ¡Hola! Soy el papá de Juegolín.
          </Text>
        </View>

        <Text style={s.para}>
          Tengo dos peques, y cada vez que tocaba organizar un rato de juego (un cumpleaños, una tarde de lluvia, un viaje largo en coche) me pasaba lo mismo: me acordaba de tres o cuatro juegos y poco más. Eché en falta una app
          que me lo pusiera fácil, sin anuncios ni registros, y como no la encontré, la hice yo.
        </Text>
        <Text style={s.para}>
          Así nació Juegolín: un cuaderno con {GAMES.length} juegos de siempre para jugar en el patio, en casa, en el campo o de viaje. Es gratis, sin anuncios, sin cuentas y funciona sin internet. Y lo va a
          seguir siendo.
        </Text>

        <View style={s.note}>
          <Text style={s.noteText}>
            Si a tus hijos, a tus alumnos o a tu grupo les ha dado buenos ratos, puedes invitarme a un café. Cualquier aportación, por pequeña que sea, me ayuda a dedicarle tiempo para añadir juegos, dibujos
            y mejoras.
          </Text>
        </View>

        <Text style={s.thanks}>¡Gracias por jugar!</Text>
      </ScrollView>
      {/* El botón queda siempre a la vista, sin tener que bajar. */}
      <View style={s.footer}>
        <Button label="Invitar a un café en Ko-fi" icon="coffee" onPress={donate} accessibilityHint="Abre la página de Juegolín en Ko-fi, en el navegador" />
        <Text style={s.small}>Se abre ko-fi.com/hernifreak en el navegador. Tú eliges cuánto.</Text>
      </View>
    </Screen>
  );
}

const makeStyles = ({ c, t }: Theme) =>
  StyleSheet.create({
    topBar: { flexDirection: 'row', paddingHorizontal: gutter - 4, paddingTop: space.s },
    body: { paddingHorizontal: gutter, paddingTop: space.s, paddingBottom: space.xl, gap: space.l },
    hero: { alignItems: 'center', gap: space.s },
    cup: { width: 128, height: 128, borderRadius: 64, backgroundColor: brand.yellow, borderWidth: 2, borderColor: ON_YELLOW, alignItems: 'center', justifyContent: 'center', marginBottom: space.s },
    overline: { ...t.hand, color: c.hueText.coral, textAlign: 'center' },
    title: { ...t.headline, color: c.ink, textAlign: 'center' },
    para: { ...t.body, color: c.ink },
    note: { padding: space.l, borderRadius: radius.card, backgroundColor: c.note, borderWidth: c.border, borderColor: c.line, transform: [{ rotate: '-0.6deg' }] },
    noteText: { ...t.bodyStrong, color: c.ink },
    footer: { paddingHorizontal: gutter, paddingTop: space.m, paddingBottom: space.l, gap: space.xs, backgroundColor: c.bg, borderTopWidth: c.border, borderTopColor: c.line },
    small: { ...t.caption, color: c.inkSoft, textAlign: 'center' },
    thanks: { ...t.handLarge, color: c.ink, textAlign: 'center', marginTop: space.s },
  });
