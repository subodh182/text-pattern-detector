package com.textpattern.detector.service;

import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

@Service
public class TextAnalyzerService {

    private static final Pattern EMAIL_PATTERN = Pattern.compile("[a-zA-Z0-9_+&*-]+(?:\\.[a-zA-Z0-9_+&*-]+)*@(?:[a-zA-Z0-9-]+\\.)+[a-zA-Z]{2,7}");
    private static final Pattern PHONE_PATTERN = Pattern.compile("\\+?\\d{1,3}[-.\\s]?\\(?\\d{1,4}\\)?[-.\\s]?\\d{1,4}[-.\\s]?\\d{1,9}");
    private static final Pattern URL_PATTERN = Pattern.compile("https?://(?:www\\.)?[-a-zA-Z0-9@:%._+~#=]{1,256}\\.[a-zA-Z0-9()]{1,6}\\b(?:[-a-zA-Z0-9()@:%_+.~#?&/=]*)");
    private static final Pattern HASHTAG_PATTERN = Pattern.compile("#\\w+");
    private static final Pattern DATE_PATTERN = Pattern.compile("\\b(?:\\d{4}[-/]\\d{2}[-/]\\d{2}|\\d{2}[-/]\\d{2}[-/]\\d{4})\\b");
    private static final Pattern IPV4_PATTERN = Pattern.compile("\\b(?:\\d{1,3}\\.){3}\\d{1,3}\\b");
    private static final Pattern IPV6_PATTERN = Pattern.compile("((([0-9a-fA-F]){1,4})\\:){7}([0-9a-fA-F]){1,4}");
    private static final Pattern UPI_PATTERN = Pattern.compile("[a-zA-Z0-9.\\-_]{2,256}@[a-zA-Z]{2,64}");
    private static final Pattern GST_PATTERN = Pattern.compile("\\d{2}[A-Z]{5}\\d{4}[A-Z]{1}[A-Z\\d]{1}[Z]{1}[A-Z\\d]{1}");
    private static final Pattern CREDIT_CARD_PATTERN = Pattern.compile("\\b(?:\\d{4}[ -]?){3}\\d{4}\\b");
    private static final Pattern AADHAAR_PATTERN = Pattern.compile("\\b\\d{4}[\\s-]\\d{4}[\\s-]\\d{4}\\b");
    private static final Pattern PAN_PATTERN = Pattern.compile("[A-Z]{5}[0-9]{4}[A-Z]{1}");
    
    private static final Pattern PIN_CODE_PATTERN = Pattern.compile("\\b[1-9][0-9]{5}\\b");
    private static final Pattern PASSPORT_PATTERN = Pattern.compile("\\b[A-PR-WYa-pr-wy][1-9]\\d\\s?\\d{4}[1-9]\\b");
    private static final Pattern VEHICLE_PATTERN = Pattern.compile("^[A-Z]{2}[ -][0-9]{1,2}(?: [A-Z])?(?: [A-Z]*)? [0-9]{4}$");
    private static final Pattern MAC_PATTERN = Pattern.compile("^([0-9A-Fa-f]{2}[:-]){5}([0-9A-Fa-f]{2})$");
    private static final Pattern HEX_COLOR_PATTERN = Pattern.compile("#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})");
    private static final Pattern TIME_PATTERN = Pattern.compile("\\b(?:[01]\\d|2[0-3]):[0-5]\\d(?::[0-5]\\d)?\\b");
    private static final Pattern HTML_TAG_PATTERN = Pattern.compile("<[^>]+>");
    private static final Pattern MD_LINK_PATTERN = Pattern.compile("\\[[^\\]]+\\]\\([^\\)]+\\)");
    private static final Pattern FILE_PATH_PATTERN = Pattern.compile("(?:/[\\w\\.\\-]+)+|(?i:[a-z]:\\\\(?:[\\w\\.\\-]+\\\\?)+)");
    private static final Pattern KEYWORDS_PATTERN = Pattern.compile("\\b(class|public|private|static|void|function|const|let|var|if|else|return|import|export)\\b");

    // Security & Threat Patterns
    private static final Pattern API_KEY_PATTERN = Pattern.compile("(?i)(api[_-]?key|access[_-]?key|secret[_-]?key|aws[_-]?access[_-]?key[_-]?id)['\"\\s:=]+([a-zA-Z0-9_\\-]{20,})");
    private static final Pattern JWT_PATTERN = Pattern.compile("eyJ[A-Za-z0-9_-]{10,}\\.[A-Za-z0-9_-]{10,}\\.[A-Za-z0-9_-]{10,}");
    private static final Pattern DB_CONN_PATTERN = Pattern.compile("(?i)(mongodb|jdbc:mysql|jdbc:postgresql|jdbc:oracle|postgres|redis)://[^\\s'\"]+");
    private static final Pattern SQL_INJECTION_PATTERN = Pattern.compile("(?i)(UNION\\s+(?:ALL\\s+)?SELECT|DROP\\s+TABLE|OR\\s+1=1|--\\s*$)");
    private static final Pattern XSS_PATTERN = Pattern.compile("(?i)(<script.*?>.*?</script>|javascript:[^\"']+)");


    public Map<String, Object> analyzeText(String text) {
        Map<String, Object> result = new HashMap<>();

        result.put("emails", extractPattern(text, EMAIL_PATTERN));
        result.put("phones", extractPattern(text, PHONE_PATTERN));
        result.put("urls", extractPattern(text, URL_PATTERN));
        result.put("hashtags", extractPattern(text, HASHTAG_PATTERN));
        result.put("dates", extractPattern(text, DATE_PATTERN));
        result.put("ipAddresses", extractPattern(text, IPV4_PATTERN));
        result.put("ipv6Addresses", extractPattern(text, IPV6_PATTERN));
        result.put("upiIds", extractPattern(text, UPI_PATTERN));
        result.put("gstNumbers", extractPattern(text, GST_PATTERN));
        result.put("creditCards", extractPattern(text, CREDIT_CARD_PATTERN));
        result.put("aadhaarNumbers", extractPattern(text, AADHAAR_PATTERN));
        result.put("panNumbers", extractPattern(text, PAN_PATTERN));
        
        result.put("pinCodes", extractPattern(text, PIN_CODE_PATTERN));
        result.put("passports", extractPattern(text, PASSPORT_PATTERN));
        result.put("vehicleNumbers", extractPattern(text, VEHICLE_PATTERN));
        result.put("macAddresses", extractPattern(text, MAC_PATTERN));
        result.put("hexColors", extractPattern(text, HEX_COLOR_PATTERN));
        result.put("times", extractPattern(text, TIME_PATTERN));
        result.put("htmlTags", extractPattern(text, HTML_TAG_PATTERN));
        result.put("mdLinks", extractPattern(text, MD_LINK_PATTERN));
        result.put("filePaths", extractPattern(text, FILE_PATH_PATTERN));
        result.put("programmingKeywords", extractPattern(text, KEYWORDS_PATTERN));
        
        result.put("apiKeys", extractPattern(text, API_KEY_PATTERN));
        result.put("jwtTokens", extractPattern(text, JWT_PATTERN));
        result.put("dbConnections", extractPattern(text, DB_CONN_PATTERN));
        result.put("sqlInjections", extractPattern(text, SQL_INJECTION_PATTERN));
        result.put("xssPayloads", extractPattern(text, XSS_PATTERN));

        result.put("statistics", calculateStatistics(text));

        return result;
    }

    private List<String> extractPattern(String text, Pattern pattern) {
        List<String> matches = new ArrayList<>();
        Matcher matcher = pattern.matcher(text);
        while (matcher.find()) {
            matches.add(matcher.group());
        }
        return matches;
    }

    private Map<String, Object> calculateStatistics(String text) {
        Map<String, Object> stats = new HashMap<>();
        int characters = text.length();
        int words = text.trim().isEmpty() ? 0 : text.trim().split("\\s+").length;
        int lines = text.split("\r\n|\r|\n").length;
        
        // Average reading speed 200 words per minute
        int readingTimeMin = (int) Math.ceil(words / 200.0);

        stats.put("characters", characters);
        stats.put("words", words);
        stats.put("lines", lines);
        stats.put("readingTime", readingTimeMin + " min");

        return stats;
    }
}
