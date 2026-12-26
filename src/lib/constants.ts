export type ThemeColors = {
    primary: string;
    secondary: string;
    accent: string;
    text: string;
    textDark: string;
};

export const TEMPLATE_CONFIG: Record<string, {
    name: string;
    hasCover: boolean;
    hasBg: boolean;
    hasClosingPhoto: boolean;
    hasHeroSlideshow?: boolean;
    hasLoveStoryPhoto?: boolean;
    hasSeparateEventPhotos?: boolean;
    defaultColors?: ThemeColors;
    colorPresets?: Array<{ name: string; colors: ThemeColors }>;
}> = {
    'rustic-01': { name: 'Rustic Minimalist', hasCover: true, hasBg: false, hasClosingPhoto: false },
    'modern-02': {
        name: 'Modern Luxury 2',
        hasCover: true,
        hasBg: false,
        hasClosingPhoto: false,
        hasHeroSlideshow: true,
        hasLoveStoryPhoto: true,
        hasSeparateEventPhotos: true,

        defaultColors: { primary: '#7B959A', secondary: '#F3F5F4', accent: '#D1E0D7', text: '#ffffff', textDark: '#2F3E40' },
        colorPresets: [
            { name: 'Teal', colors: { primary: '#7B959A', secondary: '#F3F5F4', accent: '#D1E0D7', text: '#ffffff', textDark: '#2F3E40' } },
            { name: 'Sage Green', colors: { primary: '#8BA896', secondary: '#F0F5F2', accent: '#B5CDBF', text: '#ffffff', textDark: '#3A4A40' } },
            { name: 'Dusty Blue', colors: { primary: '#6B8299', secondary: '#F0F3F5', accent: '#B2C2D1', text: '#ffffff', textDark: '#2A3742' } },
            { name: 'Navy', colors: { primary: '#1B2A47', secondary: '#F0F2F5', accent: '#A3B1C6', text: '#ffffff', textDark: '#0B1320' } },
            { name: 'Terracotta', colors: { primary: '#C07C66', secondary: '#FDF8F5', accent: '#E3C1B5', text: '#ffffff', textDark: '#4A2A20' } },
            { name: 'Dusty Rose', colors: { primary: '#B88B8E', secondary: '#FBF5F6', accent: '#DBC3C5', text: '#ffffff', textDark: '#4A3335' } },
            { name: 'Burgundy', colors: { primary: '#722F3E', secondary: '#F8F3F3', accent: '#C9A6AD', text: '#ffffff', textDark: '#3A151D' } },
            { name: 'Chocolate', colors: { primary: '#654334', secondary: '#F7F4F2', accent: '#BCA89F', text: '#ffffff', textDark: '#2D1B13' } },
            { name: 'Champagne', colors: { primary: '#C5A880', secondary: '#FDFBF7', accent: '#E3D5C1', text: '#ffffff', textDark: '#50412E' } },
            { name: 'Charcoal', colors: { primary: '#222222', secondary: '#F8F8F8', accent: '#DDDDDD', text: '#ffffff', textDark: '#111111' } }
        ]
    },
    'modern-03': {
        name: 'Modern Luxury 3',
        hasCover: true,
        hasBg: false,
        hasClosingPhoto: false,
        hasHeroSlideshow: true,
        hasLoveStoryPhoto: true,
        hasSeparateEventPhotos: true,

        defaultColors: { primary: '#7B959A', secondary: '#F3F5F4', accent: '#D1E0D7', text: '#ffffff', textDark: '#2F3E40' },
        colorPresets: [
            { name: 'Teal', colors: { primary: '#7B959A', secondary: '#F3F5F4', accent: '#D1E0D7', text: '#ffffff', textDark: '#2F3E40' } },
            { name: 'Sage Green', colors: { primary: '#8BA896', secondary: '#F0F5F2', accent: '#B5CDBF', text: '#ffffff', textDark: '#3A4A40' } },
            { name: 'Dusty Blue', colors: { primary: '#6B8299', secondary: '#F0F3F5', accent: '#B2C2D1', text: '#ffffff', textDark: '#2A3742' } },
            { name: 'Navy', colors: { primary: '#1B2A47', secondary: '#F0F2F5', accent: '#A3B1C6', text: '#ffffff', textDark: '#0B1320' } },
            { name: 'Terracotta', colors: { primary: '#C07C66', secondary: '#FDF8F5', accent: '#E3C1B5', text: '#ffffff', textDark: '#4A2A20' } },
            { name: 'Dusty Rose', colors: { primary: '#B88B8E', secondary: '#FBF5F6', accent: '#DBC3C5', text: '#ffffff', textDark: '#4A3335' } },
            { name: 'Burgundy', colors: { primary: '#722F3E', secondary: '#F8F3F3', accent: '#C9A6AD', text: '#ffffff', textDark: '#3A151D' } },
            { name: 'Chocolate', colors: { primary: '#654334', secondary: '#F7F4F2', accent: '#BCA89F', text: '#ffffff', textDark: '#2D1B13' } },
            { name: 'Champagne', colors: { primary: '#C5A880', secondary: '#FDFBF7', accent: '#E3D5C1', text: '#ffffff', textDark: '#50412E' } },
            { name: 'Charcoal', colors: { primary: '#222222', secondary: '#F8F8F8', accent: '#DDDDDD', text: '#ffffff', textDark: '#111111' } }
        ]
    },
    'modern-01': {
        name: 'Modern Luxury 1',
        hasCover: true,
        hasBg: false,
        hasClosingPhoto: false,
        hasHeroSlideshow: true,
        hasLoveStoryPhoto: true,
        hasSeparateEventPhotos: true,

        defaultColors: { primary: '#7B959A', secondary: '#F3F5F4', accent: '#D1E0D7', text: '#ffffff', textDark: '#2F3E40' },
        colorPresets: [
            { name: 'Teal', colors: { primary: '#7B959A', secondary: '#F3F5F4', accent: '#D1E0D7', text: '#ffffff', textDark: '#2F3E40' } },
            { name: 'Sage Green', colors: { primary: '#8BA896', secondary: '#F0F5F2', accent: '#B5CDBF', text: '#ffffff', textDark: '#3A4A40' } },
            { name: 'Dusty Blue', colors: { primary: '#6B8299', secondary: '#F0F3F5', accent: '#B2C2D1', text: '#ffffff', textDark: '#2A3742' } },
            { name: 'Navy', colors: { primary: '#1B2A47', secondary: '#F0F2F5', accent: '#A3B1C6', text: '#ffffff', textDark: '#0B1320' } },
            { name: 'Terracotta', colors: { primary: '#C07C66', secondary: '#FDF8F5', accent: '#E3C1B5', text: '#ffffff', textDark: '#4A2A20' } },
            { name: 'Dusty Rose', colors: { primary: '#B88B8E', secondary: '#FBF5F6', accent: '#DBC3C5', text: '#ffffff', textDark: '#4A3335' } },
            { name: 'Burgundy', colors: { primary: '#722F3E', secondary: '#F8F3F3', accent: '#C9A6AD', text: '#ffffff', textDark: '#3A151D' } },
            { name: 'Chocolate', colors: { primary: '#654334', secondary: '#F7F4F2', accent: '#BCA89F', text: '#ffffff', textDark: '#2D1B13' } },
            { name: 'Champagne', colors: { primary: '#C5A880', secondary: '#FDFBF7', accent: '#E3D5C1', text: '#ffffff', textDark: '#50412E' } },
            { name: 'Charcoal', colors: { primary: '#222222', secondary: '#F8F8F8', accent: '#DDDDDD', text: '#ffffff', textDark: '#111111' } }
        ]
    },
    'elegan-01': {
        name: 'Elegant Luxury 1',
        hasCover: true,
        hasBg: false,
        hasClosingPhoto: true,
        hasHeroSlideshow: false,
        hasLoveStoryPhoto: false,
        hasSeparateEventPhotos: false,

        defaultColors: { primary: '#7B959A', secondary: '#F3F5F4', accent: '#D1E0D7', text: '#ffffff', textDark: '#2F3E40' },
        colorPresets: [
            { name: 'Teal', colors: { primary: '#7B959A', secondary: '#F3F5F4', accent: '#D1E0D7', text: '#ffffff', textDark: '#2F3E40' } },
            { name: 'Sage Green', colors: { primary: '#8BA896', secondary: '#F0F5F2', accent: '#B5CDBF', text: '#ffffff', textDark: '#3A4A40' } },
            { name: 'Dusty Blue', colors: { primary: '#6B8299', secondary: '#F0F3F5', accent: '#B2C2D1', text: '#ffffff', textDark: '#2A3742' } },
            { name: 'Navy', colors: { primary: '#1B2A47', secondary: '#F0F2F5', accent: '#A3B1C6', text: '#ffffff', textDark: '#0B1320' } },
            { name: 'Terracotta', colors: { primary: '#C07C66', secondary: '#FDF8F5', accent: '#E3C1B5', text: '#ffffff', textDark: '#4A2A20' } },
            { name: 'Dusty Rose', colors: { primary: '#B88B8E', secondary: '#FBF5F6', accent: '#DBC3C5', text: '#ffffff', textDark: '#4A3335' } },
            { name: 'Burgundy', colors: { primary: '#722F3E', secondary: '#F8F3F3', accent: '#C9A6AD', text: '#ffffff', textDark: '#3A151D' } },
            { name: 'Chocolate', colors: { primary: '#654334', secondary: '#F7F4F2', accent: '#BCA89F', text: '#ffffff', textDark: '#2D1B13' } },
            { name: 'Champagne', colors: { primary: '#C5A880', secondary: '#FDFBF7', accent: '#E3D5C1', text: '#ffffff', textDark: '#50412E' } },
            { name: 'Charcoal', colors: { primary: '#222222', secondary: '#F8F8F8', accent: '#DDDDDD', text: '#ffffff', textDark: '#111111' } }
        ]
    },

    'elegan-02': {
        name: 'Elegant Luxury 2',
        hasCover: true,
        hasBg: false,
        hasClosingPhoto: true,
        hasHeroSlideshow: false,
        hasLoveStoryPhoto: false,
        hasSeparateEventPhotos: false,

        defaultColors: { primary: '#4A534D', secondary: '#F8F8F6', accent: '#D3D5D1', text: '#ffffff', textDark: '#1A1C1A' },
        colorPresets: [
            { name: 'Teal', colors: { primary: '#7B959A', secondary: '#F3F5F4', accent: '#D1E0D7', text: '#ffffff', textDark: '#2F3E40' } },
            { name: 'Sage Green', colors: { primary: '#8BA896', secondary: '#F0F5F2', accent: '#B5CDBF', text: '#ffffff', textDark: '#3A4A40' } },
            { name: 'Dusty Blue', colors: { primary: '#6B8299', secondary: '#F0F3F5', accent: '#B2C2D1', text: '#ffffff', textDark: '#2A3742' } },
            { name: 'Navy', colors: { primary: '#1B2A47', secondary: '#F0F2F5', accent: '#A3B1C6', text: '#ffffff', textDark: '#0B1320' } },
            { name: 'Terracotta', colors: { primary: '#C07C66', secondary: '#FDF8F5', accent: '#E3C1B5', text: '#ffffff', textDark: '#4A2A20' } },
            { name: 'Dusty Rose', colors: { primary: '#B88B8E', secondary: '#FBF5F6', accent: '#DBC3C5', text: '#ffffff', textDark: '#4A3335' } },
            { name: 'Burgundy', colors: { primary: '#722F3E', secondary: '#F8F3F3', accent: '#C9A6AD', text: '#ffffff', textDark: '#3A151D' } },
            { name: 'Chocolate', colors: { primary: '#654334', secondary: '#F7F4F2', accent: '#BCA89F', text: '#ffffff', textDark: '#2D1B13' } },
            { name: 'Champagne', colors: { primary: '#C5A880', secondary: '#FDFBF7', accent: '#E3D5C1', text: '#ffffff', textDark: '#50412E' } },
            { name: 'Charcoal', colors: { primary: '#222222', secondary: '#F8F8F8', accent: '#DDDDDD', text: '#ffffff', textDark: '#111111' } }
        ]
    },
    'elegan-03': {
        name: 'Floating Layers',
        hasCover: true,
        hasBg: false,
        hasClosingPhoto: true,
        hasHeroSlideshow: false,
        hasLoveStoryPhoto: false,
        hasSeparateEventPhotos: false,

        defaultColors: { primary: '#8A9A92', secondary: '#F4F5F4', accent: '#D0D8D3', text: '#ffffff', textDark: '#2C3531' },
        colorPresets: [
            { name: 'Muted Sage (Default)', colors: { primary: '#8A9A92', secondary: '#F4F5F4', accent: '#D0D8D3', text: '#ffffff', textDark: '#2C3531' } },
            { name: 'Soft Blush', colors: { primary: '#D4B8B1', secondary: '#FAF6F5', accent: '#E3CCC7', text: '#ffffff', textDark: '#4A3B38' } },
            { name: 'Dusty Blue', colors: { primary: '#889CABC', secondary: '#F2F5F8', accent: '#B4C5D1', text: '#ffffff', textDark: '#2C3946' } },
            { name: 'Warm Sand', colors: { primary: '#C2B29A', secondary: '#FCFBF9', accent: '#DCD1C2', text: '#ffffff', textDark: '#4A4132' } },
            { name: 'Lavender Mist', colors: { primary: '#A69EAD', secondary: '#F7F5F9', accent: '#C8C1CE', text: '#ffffff', textDark: '#3D3545' } },
            { name: 'Ash Grey', colors: { primary: '#929292', secondary: '#F8F8F8', accent: '#C4C4C4', text: '#ffffff', textDark: '#333333' } }
        ]
    },
};

export const PRESET_MUSIC = [
    { label: '-- Pilih Lagu Bawaan --', value: '' },
    { label: 'Upload Lagu Sendiri', value: 'custom' },
    { label: 'Laksana Surgaku', value: `${process.env.NEXT_PUBLIC_R2_URL}/master-music/laksana-surgaku.mp3` },
];