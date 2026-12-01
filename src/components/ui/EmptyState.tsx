import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Inbox } from 'lucide-react-native';

interface EmptyStateProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
  actionLabel?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  description,
  icon,
  actionLabel,
  onAction,
}) => {
  return (
    <View style={styles.card}>
      <View style={styles.iconCircle}>
        {icon ?? <Inbox size={26} color="#7E5DF6" />}
      </View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
      {actionLabel && onAction ? (
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={onAction}
          style={styles.button}
        >
          <Text style={styles.buttonText}>{actionLabel}</Text>
        </TouchableOpacity>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#E8EFF3',
    paddingHorizontal: 24,
    paddingVertical: 28,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.04,
    shadowRadius: 14,
    elevation: 2,
  },
  iconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#F3EEFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  title: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '700',
    fontSize: 17,
    lineHeight: 24,
    color: '#111827',
    textAlign: 'center',
  },
  description: {
    fontFamily: 'Cairo-Regular',
    fontSize: 14,
    lineHeight: 20,
    color: '#6B7280',
    textAlign: 'center',
    maxWidth: 280,
  },
  button: {
    marginTop: 6,
    backgroundColor: '#7E5DF6',
    borderRadius: 18,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  buttonText: {
    fontFamily: 'Cairo-Bold',
    fontWeight: '700',
    fontSize: 13,
    color: '#FFFFFF',
  },
});
