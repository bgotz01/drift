'use client';

import { useState, useRef, useEffect } from 'react';

interface CountryData {
    name: string;
    display: string;
}

interface CountryAutocompleteProps {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    className?: string;
}

// Comprehensive list of countries and popular travel regions
const COUNTRIES_DATABASE: CountryData[] = [
    // Popular travel destinations first
    { name: 'Thailand', display: 'Thailand' },
    { name: 'Indonesia', display: 'Indonesia' },
    { name: 'Japan', display: 'Japan' },
    { name: 'Spain', display: 'Spain' },
    { name: 'Italy', display: 'Italy' },
    { name: 'France', display: 'France' },
    { name: 'Germany', display: 'Germany' },
    { name: 'United Kingdom', display: 'United Kingdom' },
    { name: 'Netherlands', display: 'Netherlands' },
    { name: 'Greece', display: 'Greece' },
    { name: 'Portugal', display: 'Portugal' },
    { name: 'Turkey', display: 'Turkey' },
    { name: 'Vietnam', display: 'Vietnam' },
    { name: 'India', display: 'India' },
    { name: 'Australia', display: 'Australia' },
    { name: 'United States', display: 'United States' },
    { name: 'Canada', display: 'Canada' },
    { name: 'Mexico', display: 'Mexico' },
    { name: 'Colombia', display: 'Colombia' },
    { name: 'Argentina', display: 'Argentina' },
    { name: 'Brazil', display: 'Brazil' },
    { name: 'South Africa', display: 'South Africa' },
    { name: 'Morocco', display: 'Morocco' },
    { name: 'Egypt', display: 'Egypt' },

    // All other countries alphabetically
    { name: 'Afghanistan', display: 'Afghanistan' },
    { name: 'Albania', display: 'Albania' },
    { name: 'Algeria', display: 'Algeria' },
    { name: 'Andorra', display: 'Andorra' },
    { name: 'Angola', display: 'Angola' },
    { name: 'Antigua and Barbuda', display: 'Antigua and Barbuda' },
    { name: 'Armenia', display: 'Armenia' },
    { name: 'Austria', display: 'Austria' },
    { name: 'Azerbaijan', display: 'Azerbaijan' },
    { name: 'Bahamas', display: 'Bahamas' },
    { name: 'Bahrain', display: 'Bahrain' },
    { name: 'Bangladesh', display: 'Bangladesh' },
    { name: 'Barbados', display: 'Barbados' },
    { name: 'Belarus', display: 'Belarus' },
    { name: 'Belgium', display: 'Belgium' },
    { name: 'Belize', display: 'Belize' },
    { name: 'Benin', display: 'Benin' },
    { name: 'Bhutan', display: 'Bhutan' },
    { name: 'Bolivia', display: 'Bolivia' },
    { name: 'Bosnia and Herzegovina', display: 'Bosnia and Herzegovina' },
    { name: 'Botswana', display: 'Botswana' },
    { name: 'Brunei', display: 'Brunei' },
    { name: 'Bulgaria', display: 'Bulgaria' },
    { name: 'Burkina Faso', display: 'Burkina Faso' },
    { name: 'Burundi', display: 'Burundi' },
    { name: 'Cambodia', display: 'Cambodia' },
    { name: 'Cameroon', display: 'Cameroon' },
    { name: 'Cape Verde', display: 'Cape Verde' },
    { name: 'Central African Republic', display: 'Central African Republic' },
    { name: 'Chad', display: 'Chad' },
    { name: 'Chile', display: 'Chile' },
    { name: 'China', display: 'China' },
    { name: 'Comoros', display: 'Comoros' },
    { name: 'Congo', display: 'Congo' },
    { name: 'Costa Rica', display: 'Costa Rica' },
    { name: 'Croatia', display: 'Croatia' },
    { name: 'Cuba', display: 'Cuba' },
    { name: 'Cyprus', display: 'Cyprus' },
    { name: 'Czech Republic', display: 'Czech Republic' },
    { name: 'Denmark', display: 'Denmark' },
    { name: 'Djibouti', display: 'Djibouti' },
    { name: 'Dominica', display: 'Dominica' },
    { name: 'Dominican Republic', display: 'Dominican Republic' },
    { name: 'Ecuador', display: 'Ecuador' },
    { name: 'El Salvador', display: 'El Salvador' },
    { name: 'Equatorial Guinea', display: 'Equatorial Guinea' },
    { name: 'Eritrea', display: 'Eritrea' },
    { name: 'Estonia', display: 'Estonia' },
    { name: 'Eswatini', display: 'Eswatini' },
    { name: 'Ethiopia', display: 'Ethiopia' },
    { name: 'Fiji', display: 'Fiji' },
    { name: 'Finland', display: 'Finland' },
    { name: 'Gabon', display: 'Gabon' },
    { name: 'Gambia', display: 'Gambia' },
    { name: 'Georgia', display: 'Georgia' },
    { name: 'Ghana', display: 'Ghana' },
    { name: 'Grenada', display: 'Grenada' },
    { name: 'Guatemala', display: 'Guatemala' },
    { name: 'Guinea', display: 'Guinea' },
    { name: 'Guinea-Bissau', display: 'Guinea-Bissau' },
    { name: 'Guyana', display: 'Guyana' },
    { name: 'Haiti', display: 'Haiti' },
    { name: 'Honduras', display: 'Honduras' },
    { name: 'Hungary', display: 'Hungary' },
    { name: 'Iceland', display: 'Iceland' },
    { name: 'Iran', display: 'Iran' },
    { name: 'Iraq', display: 'Iraq' },
    { name: 'Ireland', display: 'Ireland' },
    { name: 'Israel', display: 'Israel' },
    { name: 'Ivory Coast', display: 'Ivory Coast' },
    { name: 'Jamaica', display: 'Jamaica' },
    { name: 'Jordan', display: 'Jordan' },
    { name: 'Kazakhstan', display: 'Kazakhstan' },
    { name: 'Kenya', display: 'Kenya' },
    { name: 'Kiribati', display: 'Kiribati' },
    { name: 'Kuwait', display: 'Kuwait' },
    { name: 'Kyrgyzstan', display: 'Kyrgyzstan' },
    { name: 'Laos', display: 'Laos' },
    { name: 'Latvia', display: 'Latvia' },
    { name: 'Lebanon', display: 'Lebanon' },
    { name: 'Lesotho', display: 'Lesotho' },
    { name: 'Liberia', display: 'Liberia' },
    { name: 'Libya', display: 'Libya' },
    { name: 'Liechtenstein', display: 'Liechtenstein' },
    { name: 'Lithuania', display: 'Lithuania' },
    { name: 'Luxembourg', display: 'Luxembourg' },
    { name: 'Madagascar', display: 'Madagascar' },
    { name: 'Malawi', display: 'Malawi' },
    { name: 'Malaysia', display: 'Malaysia' },
    { name: 'Maldives', display: 'Maldives' },
    { name: 'Mali', display: 'Mali' },
    { name: 'Malta', display: 'Malta' },
    { name: 'Marshall Islands', display: 'Marshall Islands' },
    { name: 'Mauritania', display: 'Mauritania' },
    { name: 'Mauritius', display: 'Mauritius' },
    { name: 'Micronesia', display: 'Micronesia' },
    { name: 'Moldova', display: 'Moldova' },
    { name: 'Monaco', display: 'Monaco' },
    { name: 'Mongolia', display: 'Mongolia' },
    { name: 'Montenegro', display: 'Montenegro' },
    { name: 'Mozambique', display: 'Mozambique' },
    { name: 'Myanmar', display: 'Myanmar' },
    { name: 'Namibia', display: 'Namibia' },
    { name: 'Nauru', display: 'Nauru' },
    { name: 'Nepal', display: 'Nepal' },
    { name: 'New Zealand', display: 'New Zealand' },
    { name: 'Nicaragua', display: 'Nicaragua' },
    { name: 'Niger', display: 'Niger' },
    { name: 'Nigeria', display: 'Nigeria' },
    { name: 'North Korea', display: 'North Korea' },
    { name: 'North Macedonia', display: 'North Macedonia' },
    { name: 'Norway', display: 'Norway' },
    { name: 'Oman', display: 'Oman' },
    { name: 'Pakistan', display: 'Pakistan' },
    { name: 'Palau', display: 'Palau' },
    { name: 'Panama', display: 'Panama' },
    { name: 'Papua New Guinea', display: 'Papua New Guinea' },
    { name: 'Paraguay', display: 'Paraguay' },
    { name: 'Peru', display: 'Peru' },
    { name: 'Philippines', display: 'Philippines' },
    { name: 'Poland', display: 'Poland' },
    { name: 'Qatar', display: 'Qatar' },
    { name: 'Romania', display: 'Romania' },
    { name: 'Russia', display: 'Russia' },
    { name: 'Rwanda', display: 'Rwanda' },
    { name: 'Saint Kitts and Nevis', display: 'Saint Kitts and Nevis' },
    { name: 'Saint Lucia', display: 'Saint Lucia' },
    { name: 'Saint Vincent and the Grenadines', display: 'Saint Vincent and the Grenadines' },
    { name: 'Samoa', display: 'Samoa' },
    { name: 'San Marino', display: 'San Marino' },
    { name: 'Sao Tome and Principe', display: 'Sao Tome and Principe' },
    { name: 'Saudi Arabia', display: 'Saudi Arabia' },
    { name: 'Senegal', display: 'Senegal' },
    { name: 'Serbia', display: 'Serbia' },
    { name: 'Seychelles', display: 'Seychelles' },
    { name: 'Sierra Leone', display: 'Sierra Leone' },
    { name: 'Singapore', display: 'Singapore' },
    { name: 'Slovakia', display: 'Slovakia' },
    { name: 'Slovenia', display: 'Slovenia' },
    { name: 'Solomon Islands', display: 'Solomon Islands' },
    { name: 'Somalia', display: 'Somalia' },
    { name: 'South Korea', display: 'South Korea' },
    { name: 'South Sudan', display: 'South Sudan' },
    { name: 'Sri Lanka', display: 'Sri Lanka' },
    { name: 'Sudan', display: 'Sudan' },
    { name: 'Suriname', display: 'Suriname' },
    { name: 'Sweden', display: 'Sweden' },
    { name: 'Switzerland', display: 'Switzerland' },
    { name: 'Syria', display: 'Syria' },
    { name: 'Taiwan', display: 'Taiwan' },
    { name: 'Tajikistan', display: 'Tajikistan' },
    { name: 'Tanzania', display: 'Tanzania' },
    { name: 'Timor-Leste', display: 'Timor-Leste' },
    { name: 'Togo', display: 'Togo' },
    { name: 'Tonga', display: 'Tonga' },
    { name: 'Trinidad and Tobago', display: 'Trinidad and Tobago' },
    { name: 'Tunisia', display: 'Tunisia' },
    { name: 'Turkmenistan', display: 'Turkmenistan' },
    { name: 'Tuvalu', display: 'Tuvalu' },
    { name: 'Uganda', display: 'Uganda' },
    { name: 'Ukraine', display: 'Ukraine' },
    { name: 'United Arab Emirates', display: 'United Arab Emirates' },
    { name: 'Uruguay', display: 'Uruguay' },
    { name: 'Uzbekistan', display: 'Uzbekistan' },
    { name: 'Vanuatu', display: 'Vanuatu' },
    { name: 'Vatican City', display: 'Vatican City' },
    { name: 'Venezuela', display: 'Venezuela' },
    { name: 'Yemen', display: 'Yemen' },
    { name: 'Zambia', display: 'Zambia' },
    { name: 'Zimbabwe', display: 'Zimbabwe' },

    // Popular regions for "want to visit"
    { name: 'Southeast Asia', display: 'Southeast Asia' },
    { name: 'South America', display: 'South America' },
    { name: 'Central America', display: 'Central America' },
    { name: 'Eastern Europe', display: 'Eastern Europe' },
    { name: 'Scandinavia', display: 'Scandinavia' },
    { name: 'Middle East', display: 'Middle East' },
    { name: 'East Africa', display: 'East Africa' },
    { name: 'West Africa', display: 'West Africa' },
    { name: 'Central Asia', display: 'Central Asia' },
    { name: 'Pacific Islands', display: 'Pacific Islands' },
];

export default function CountryAutocomplete({ value, onChange, placeholder, className }: CountryAutocompleteProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [filteredCountries, setFilteredCountries] = useState<CountryData[]>([]);
    const [highlightedIndex, setHighlightedIndex] = useState(-1);
    const [justSelected, setJustSelected] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (justSelected) {
            setJustSelected(false);
            return;
        }

        if (value.length > 1) {
            const searchTerm = value.toLowerCase();
            const results = COUNTRIES_DATABASE.filter(country =>
                country.name.toLowerCase().startsWith(searchTerm) ||
                country.display.toLowerCase().includes(searchTerm)
            ).slice(0, 10);

            setFilteredCountries(results);
            // Only open if we don't have an exact match (meaning user is still typing)
            const hasExactMatch = results.some(country =>
                country.display.toLowerCase() === searchTerm.toLowerCase()
            );
            setIsOpen(results.length > 0 && !hasExactMatch);
        } else {
            setFilteredCountries([]);
            setIsOpen(false);
        }
        setHighlightedIndex(-1);
    }, [value, justSelected]);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        onChange(e.target.value);
    };

    const handleCountrySelect = (country: CountryData) => {
        setJustSelected(true);
        onChange(country.display);
        setIsOpen(false);
        inputRef.current?.blur();
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (!isOpen) return;

        switch (e.key) {
            case 'ArrowDown':
                e.preventDefault();
                setHighlightedIndex(prev =>
                    prev < filteredCountries.length - 1 ? prev + 1 : prev
                );
                break;
            case 'ArrowUp':
                e.preventDefault();
                setHighlightedIndex(prev => prev > 0 ? prev - 1 : prev);
                break;
            case 'Enter':
                e.preventDefault();
                if (highlightedIndex >= 0 && highlightedIndex < filteredCountries.length) {
                    handleCountrySelect(filteredCountries[highlightedIndex]);
                }
                break;
            case 'Escape':
                setIsOpen(false);
                inputRef.current?.blur();
                break;
        }
    };

    return (
        <div className="relative" ref={dropdownRef}>
            <input
                ref={inputRef}
                type="text"
                value={value}
                onChange={handleInputChange}
                onKeyDown={handleKeyDown}
                placeholder={placeholder}
                className={className}
                autoComplete="off"
            />

            {isOpen && filteredCountries.length > 0 && (
                <div className="absolute z-50 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-y-auto">
                    {filteredCountries.map((country, index) => (
                        <button
                            key={country.display}
                            type="button"
                            onClick={() => handleCountrySelect(country)}
                            className={`w-full px-3 py-2 text-left hover:bg-gray-50 focus:bg-gray-50 focus:outline-none ${index === highlightedIndex ? 'bg-gray-50' : ''
                                }`}
                            onMouseEnter={() => setHighlightedIndex(index)}
                        >
                            <div className="text-sm text-gray-900">{country.name}</div>
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}