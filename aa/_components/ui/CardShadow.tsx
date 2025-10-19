import { View,Text } from "react-native";


export default function CardShadow({children, className, ...props}: {children: React.ReactNode, className?: string}) {
    return (
      <View
        {...props}
        className={`${className} bg-white rounded-3xl p-2.5`}
        style={{
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.1,
          shadowRadius: 5,
          elevation: 5,
        }}
      >
      {children}
    </View>
    )
} 