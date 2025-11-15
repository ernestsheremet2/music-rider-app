'use client';

import React from 'react';
import { usePWAUpdateContext } from '@/components/providers/pwa-update-provider';
import { useI18n } from '@/hooks/useI18n';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Download, 
  RefreshCw, 
  CheckCircle, 
  Wifi, 
  WifiOff,
  Trash2,
  Clock
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface UpdateStatusProps {
  className?: string;
  showClearCache?: boolean;
}

export const UpdateStatus: React.FC<UpdateStatusProps> = ({ 
  className, 
  showClearCache = true 
}) => {
  const { t } = useI18n();
  const { 
    updateAvailable, 
    isUpdating, 
    isOnline, 
    lastUpdateCheck,
    checkForUpdate,
    installUpdate,
    clearCache
  } = usePWAUpdateContext();

  const formatLastCheck = (date: Date | null) => {
    if (!date) return 'Never';
    
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / (1000 * 60));
    
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes} minutes ago`;
    
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours} hours ago`;
    
    return date.toLocaleDateString();
  };

  return (
    <Card className={cn('w-full', className)}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          {updateAvailable ? (
            <Download className="w-5 h-5 text-orange-500" />
          ) : (
            <CheckCircle className="w-5 h-5 text-green-500" />
          )}
          App Updates
        </CardTitle>
        <CardDescription>
          Manage app updates and cache settings
        </CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Connection Status */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {isOnline ? (
              <>
                <Wifi className="w-4 h-4 text-green-500" />
                <span className="text-sm">Online</span>
              </>
            ) : (
              <>
                <WifiOff className="w-4 h-4 text-orange-500" />
                <span className="text-sm">Offline</span>
              </>
            )}
          </div>
          
          <Badge variant={isOnline ? "default" : "outline"}>
            {isOnline ? 'Connected' : 'Disconnected'}
          </Badge>
        </div>

        {/* Update Status */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Update Status</span>
            <Badge variant={updateAvailable ? "destructive" : "default"}>
              {updateAvailable ? 'Update Available' : 'Up to Date'}
            </Badge>
          </div>

          {updateAvailable && (
            <div className="p-3 border rounded-md bg-orange-50 dark:bg-orange-950 border-orange-200 dark:border-orange-800">
              <p className="text-sm text-orange-800 dark:text-orange-200 mb-2">
                {t('update.newVersionAvailable')}
              </p>
              <Button
                onClick={installUpdate}
                disabled={isUpdating || !isOnline}
                size="sm"
                className="w-full"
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
          )}
        </div>

        {/* Last Check */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Last Check</span>
          </div>
          <span className="text-sm">{formatLastCheck(lastUpdateCheck)}</span>
        </div>

        {/* Actions */}
        <div className="flex gap-2 pt-2">
          <Button
            onClick={checkForUpdate}
            disabled={isUpdating || !isOnline}
            variant="outline"
            size="sm"
            className="flex-1"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Check for Updates
          </Button>
          
          {showClearCache && (
            <Button
              onClick={() => {
                clearCache();
                // Show a toast or confirmation
                console.log('Cache cleared');
              }}
              variant="outline"
              size="sm"
              className="flex-1"
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Clear Cache
            </Button>
          )}
        </div>

        {/* Help Text */}
        <div className="text-xs text-muted-foreground pt-2 border-t">
          <p>
            The app automatically checks for updates every 30 minutes and when you return to the tab.
            {!isOnline && ' Updates will be available when you reconnect to the internet.'}
          </p>
        </div>
      </CardContent>
    </Card>
  );
};