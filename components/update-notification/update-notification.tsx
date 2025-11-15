'use client';

import React from 'react';
import { usePWAUpdate } from '@/hooks/usePWAUpdate';
import { useI18n } from '@/hooks/useI18n';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Download, Wifi, WifiOff, RefreshCw } from 'lucide-react';
import { cn } from '@/lib/utils';

interface UpdateNotificationProps {
  className?: string;
  compact?: boolean;
}

export const UpdateNotification: React.FC<UpdateNotificationProps> = ({ 
  className, 
  compact = false 
}) => {
  const { t } = useI18n();
  const { 
    updateAvailable, 
    isUpdating, 
    isOnline, 
    installUpdate, 
    skipUpdate,
    checkForUpdate 
  } = usePWAUpdate();

  if (!updateAvailable && isOnline) return null;

  if (compact) {
    return (
      <div className={cn('fixed top-4 right-4 z-50', className)}>
        {!isOnline && (
          <Badge variant="outline" className="mb-2 bg-background">
            <WifiOff className="w-3 h-3 mr-1" />
            Offline
          </Badge>
        )}
        
        {updateAvailable && (
          <Card className="w-80 shadow-lg border-primary">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Download className="w-4 h-4 text-primary" />
                  <span className="text-sm font-medium">
                    {t('update.newVersionAvailable')}
                  </span>
                </div>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={skipUpdate}
                    disabled={isUpdating}
                  >
                    {t('update.updateLater')}
                  </Button>
                  <Button
                    size="sm"
                    onClick={installUpdate}
                    disabled={isUpdating}
                  >
                    {isUpdating ? (
                      <>
                        <RefreshCw className="w-3 h-3 mr-1 animate-spin" />
                        {t('update.updating')}
                      </>
                    ) : (
                      t('update.updateNow')
                    )}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    );
  }

  return (
    <div className={cn('w-full max-w-md mx-auto', className)}>
      {/* Offline Notice */}
      {!isOnline && (
        <Card className="mb-4 border-orange-200 bg-orange-50 dark:bg-orange-950 dark:border-orange-800">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-orange-800 dark:text-orange-200">
              <WifiOff className="w-5 h-5" />
              You&apos;re Offline
            </CardTitle>
            <CardDescription className="text-orange-700 dark:text-orange-300">
              {t('update.offlineNotice')}
            </CardDescription>
          </CardHeader>
        </Card>
      )}

      {/* Update Available */}
      {updateAvailable && (
        <Card className="border-primary bg-primary/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Download className="w-5 h-5 text-primary" />
              {t('update.newVersionAvailable')}
            </CardTitle>
            <CardDescription>
              A new version of the app is ready to install. Update now for the latest features and improvements.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={skipUpdate}
                disabled={isUpdating}
                className="flex-1"
              >
                {t('update.updateLater')}
              </Button>
              <Button
                onClick={installUpdate}
                disabled={isUpdating}
                className="flex-1"
              >
                {isUpdating ? (
                  <>
                    <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                    {t('update.updating')}
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4 mr-2" />
                    {t('update.updateNow')}
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Connection Status & Manual Check */}
      <div className="flex items-center justify-between mt-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          {isOnline ? (
            <>
              <Wifi className="w-4 h-4 text-green-500" />
              Online
            </>
          ) : (
            <>
              <WifiOff className="w-4 h-4 text-orange-500" />
              Offline
            </>
          )}
        </div>
        
        {isOnline && (
          <Button
            variant="ghost"
            size="sm"
            onClick={checkForUpdate}
            className="h-auto p-1 text-xs"
          >
            <RefreshCw className="w-3 h-3 mr-1" />
            Check for updates
          </Button>
        )}
      </div>
    </div>
  );
};