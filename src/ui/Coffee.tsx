import { useEffect, useRef } from 'react';
import { Animated, Easing, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../store/settingsStore';
import { useStyles } from './components';
import { tap } from './feedback';
import { Icon } from './icons';
import { useReducedMotion } from './motion';
import { brand, radius, space, type Theme } from './theme';
import { pushOverlay } from './uiStore';

/**
 * Excepción a la regla 90/10 del tema: el café va en amarillo de la marca para que se vea mucho (lo pidió el autor).
 * Tinta fija sobre el amarillo: se lee igual en todos los estilos (más de 12:1).
 */
const ON_YELLOW = '#2B2724';

export const openSupport = (): void => {
  tap();
  pushOverlay({ name: 'apoyo' });
};

/** Taza de café flotante, encima de la barra de pestañas. Se balancea una vez al aparecer para que se vea. */
export function CoffeeFab() {
  const s = useStyles(makeStyles);
  const insets = useSafeAreaInsets();
  const reduced = useReducedMotion();
  const wiggle = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (reduced) return;
    const anim = Animated.sequence([
      Animated.delay(900),
      Animated.timing(wiggle, { toValue: 1, duration: 900, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
    ]);
    anim.start();
    return () => anim.stop();
  }, [reduced, wiggle]);
  const rotate = wiggle.interpolate({ inputRange: [0, 0.25, 0.5, 0.75, 1], outputRange: ['0deg', '-12deg', '10deg', '-6deg', '0deg'] });
  return (
    <Animated.View style={[s.fabWrap, { bottom: insets.bottom + space.m + 92, transform: [{ rotate }] }]}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Invítame a un café"
        accessibilityHint="Abre la página para apoyar Juegolín con una donación"
        hitSlop={6}
        onPress={openSupport}
        style={({ pressed }) => [s.fab, { transform: [{ scale: pressed ? 0.94 : 1 }] }]}
      >
        <Icon name="coffee" size={32} color={ON_YELLOW} />
        <View style={s.badge}>
          <Icon name="heart" size={14} color={brand.white} />
        </View>
      </Pressable>
    </Animated.View>
  );
}

/** Tarjeta amarilla de la portada: «¿Os ha dado buenos ratos? Invítame a un café». */
export function CoffeeCard() {
  const s = useStyles(makeStyles);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="¿Os ha dado buenos ratos? Invítame a un café"
      accessibilityHint="Abre la página para apoyar Juegolín con una donación"
      onPress={openSupport}
      style={({ pressed }) => [s.card, { opacity: pressed ? 0.85 : 1 }]}
    >
      <View style={s.cardIcon}>
        <Icon name="coffee" size={28} color={ON_YELLOW} />
      </View>
      <View style={{ flex: 1, gap: 2 }}>
        <Text style={s.cardTitle}>Invítame a un café</Text>
        <Text style={s.cardText}>Si Juegolín os ha dado buenos ratos</Text>
      </View>
      <Icon name="chevron" size={22} color={ON_YELLOW} />
    </Pressable>
  );
}

const makeStyles = ({ c, t }: Theme) =>
  StyleSheet.create({
    fabWrap: { position: 'absolute', right: space.l },
    fab: {
      width: 64,
      height: 64,
      borderRadius: 32,
      backgroundColor: brand.yellow,
      borderWidth: 2,
      borderColor: ON_YELLOW,
      alignItems: 'center',
      justifyContent: 'center',
      elevation: 8,
      shadowColor: '#000',
      shadowOpacity: 0.2,
      shadowRadius: 12,
      shadowOffset: { width: 0, height: 5 },
    },
    badge: {
      position: 'absolute',
      top: -4,
      right: -4,
      width: 26,
      height: 26,
      borderRadius: 13,
      backgroundColor: '#B23A33',
      borderWidth: 2,
      borderColor: brand.white,
      alignItems: 'center',
      justifyContent: 'center',
    },
    card: { flexDirection: 'row', alignItems: 'center', gap: space.m, padding: space.m, borderRadius: radius.card, backgroundColor: brand.yellow, borderWidth: 2, borderColor: ON_YELLOW },
    cardIcon: { width: 48, height: 48, borderRadius: 24, backgroundColor: brand.white, borderWidth: 1.5, borderColor: ON_YELLOW, alignItems: 'center', justifyContent: 'center' },
    cardTitle: { ...t.bodyStrong, color: ON_YELLOW },
    cardText: { ...t.caption, color: ON_YELLOW },
  });
