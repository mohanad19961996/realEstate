import { motion, AnimatePresence } from 'motion/react';
import { X, Palette, Sun, Moon, Languages } from 'lucide-react';
import { useTheme, ColorTheme } from '../contexts/theme-context';
import { useLanguage } from '../contexts/language-context';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Separator } from './ui/separator';

const colorThemes: { value: ColorTheme; label: string; color: string }[] = [
  { value: 'blue', label: 'theme.blue', color: '#2563eb' },
  { value: 'green', label: 'theme.green', color: '#16a34a' },
  { value: 'purple', label: 'theme.purple', color: '#9333ea' },
  { value: 'orange', label: 'theme.orange', color: '#ea580c' },
  { value: 'red', label: 'theme.red', color: '#dc2626' },
  { value: 'teal', label: 'theme.teal', color: '#0d9488' },
];

export function ThemePanel() {
  const { colorTheme, mode, setColorTheme, toggleMode, isThemePanelOpen, setIsThemePanelOpen } = useTheme();
  const { language, setLanguage, t, dir } = useLanguage();

  return (
    <AnimatePresence>
      {isThemePanelOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 cursor-pointer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsThemePanelOpen(false)}
          />
          
          {/* Panel */}
          <motion.div
            className={`fixed top-0 ${dir === 'rtl' ? 'left-0' : 'right-0'} h-full w-80 z-50`}
            initial={{ x: dir === 'rtl' ? -320 : 320 }}
            animate={{ x: 0 }}
            exit={{ x: dir === 'rtl' ? -320 : 320 }}
            transition={{ type: 'spring', damping: 20 }}
          >
            <Card className="h-full rounded-none border-l border-border bg-background/95 backdrop-blur-md">
              <div className="p-6">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <Palette className="w-5 h-5 text-primary" />
                    <h2 className="text-lg font-medium">{t('theme.title')}</h2>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsThemePanelOpen(false)}
                    className="w-8 h-8 p-0 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>

                {/* Language Selection */}
                <div className="mb-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Languages className="w-4 h-4 text-foreground" />
                    <label className="text-sm font-medium">{t('language')}</label>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <Button
                      variant={language === 'ar' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setLanguage('ar')}
                      className="justify-start cursor-pointer"
                    >
                      {t('arabic')}
                    </Button>
                    <Button
                      variant={language === 'en' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setLanguage('en')}
                      className="justify-start cursor-pointer"
                    >
                      {t('english')}
                    </Button>
                  </div>
                </div>

                <Separator className="mb-6" />

                {/* Mode Selection */}
                <div className="mb-6">
                  <label className="text-sm font-medium mb-3 block">{t('theme.mode')}</label>
                  <div className="grid grid-cols-2 gap-2">
                    <Button
                      variant={mode === 'light' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => toggleMode()}
                      className="justify-start gap-2 cursor-pointer"
                      disabled={mode === 'light'}
                    >
                      <Sun className="w-4 h-4" />
                      {t('theme.light')}
                    </Button>
                    <Button
                      variant={mode === 'dark' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => toggleMode()}
                      className="justify-start gap-2 cursor-pointer"
                      disabled={mode === 'dark'}
                    >
                      <Moon className="w-4 h-4" />
                      {t('theme.dark')}
                    </Button>
                  </div>
                </div>

                <Separator className="mb-6" />

                {/* Color Theme Selection */}
                <div>
                  <label className="text-sm font-medium mb-3 block">{t('theme.colorTheme')}</label>
                  <div className="grid grid-cols-2 gap-2">
                    {colorThemes.map((theme) => (
                      <motion.div
                        key={theme.value}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <Button
                          variant={colorTheme === theme.value ? 'default' : 'outline'}
                          size="sm"
                          onClick={() => {
                            setColorTheme(theme.value);
                            setIsThemePanelOpen(false);
                          }}
                          className="justify-start gap-2 w-full cursor-pointer"
                        >
                          <div
                            className="w-3 h-3 rounded-full"
                            style={{ backgroundColor: theme.color }}
                          />
                          {t(theme.label)}
                        </Button>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}