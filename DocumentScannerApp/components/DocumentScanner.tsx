import {useState} from 'react';
import {Button, ActivityIndicator} from 'react-native';

type Props = {
    imageUri: string;
    onTextExtracted: (text: string) => void;
};

export default function DocumentScanner({imageUri, onTextExtracted}: Props) {
    const [loading, setLoading] = useState(false);
    const handleScan = async () => {
        setLoading(true);
        const {default: Tesseract} = await import('tesseract.js');
        const result = await Tesseract.recognize(imageUri, 'eng');
        setLoading(false);
        onTextExtracted(result.data.text);
    };
    return loading ? (
        <ActivityIndicator size="large" />
    ) : (
        <Button title="Scan" onPress={handleScan} />
    );
}
