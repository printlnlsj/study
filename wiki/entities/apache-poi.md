---
type: Entity
title: Apache POI
description: Java로 xlsx를 읽고 쓰는 라이브러리. XSSF가 OOM을 내는 이유와 SXSSF·SAX로 Heap을 일정하게 유지하는 법, 수식·날짜·style·보안을 다룬다.
tags: [apache-poi, excel, java, xlsx, streaming, memory]
status: draft
generated:
  by: claude-code/claude-opus-5-6
  at: "2026-12-24T00:00:00+09:00"
stale_after: "2027-06-24"
x-study-lesson: apache-poi.lesson.json
sources:
  - id: index
    resource: https://poi.apache.org/index.html
    title: "Apache POI: Project News"
  - id: changes
    resource: https://poi.apache.org/changes.html
    title: "Apache POI: Changelog"
  - id: components
    resource: https://poi.apache.org/components/index.html
    title: "Apache POI: Component Overview"
  - id: ss
    resource: https://poi.apache.org/components/spreadsheet/index.html
    title: "Apache POI: HSSF and XSSF Overview"
  - id: quick
    resource: https://poi.apache.org/components/spreadsheet/quick-guide.html
    title: "Apache POI: Busy Developers' Guide"
  - id: howto
    resource: https://poi.apache.org/components/spreadsheet/how-to.html
    title: "Apache POI: The New Halloween Document (How-To)"
  - id: limits
    resource: https://poi.apache.org/components/spreadsheet/limitations.html
    title: "Apache POI: Limitations"
  - id: eval
    resource: https://poi.apache.org/components/spreadsheet/eval.html
    title: "Apache POI: Formula Evaluation"
  - id: formula
    resource: https://poi.apache.org/components/spreadsheet/formula.html
    title: "Apache POI: Formula Support"
  - id: faq
    resource: https://poi.apache.org/help/faq.html
    title: "Apache POI: FAQ"
  - id: zipjd
    resource: https://poi.apache.org/apidocs/dev/org/apache/poi/openxml4j/util/ZipSecureFile.html
    title: "Javadoc: ZipSecureFile"
  - id: config
    resource: https://poi.apache.org/components/configuration.html
    title: "Apache POI: Configuration"
  - id: security
    resource: https://poi.apache.org/security.html
    title: "Apache POI: Security guidance"
  - id: sxjd
    resource: https://poi.apache.org/apidocs/dev/org/apache/poi/xssf/streaming/SXSSFWorkbook.html
    title: "Javadoc: SXSSFWorkbook"
  - id: dfjd
    resource: https://poi.apache.org/apidocs/dev/org/apache/poi/ss/usermodel/DataFormatter.html
    title: "Javadoc: DataFormatter"
  - id: stylejd
    resource: https://poi.apache.org/apidocs/dev/org/apache/poi/ss/SpreadsheetVersion.html
    title: "Javadoc: SpreadsheetVersion"
  - id: excelspec
    resource: https://support.microsoft.com/en-us/office/excel-specifications-and-limits-1672b34d-7043-467e-8e27-269d656771c3
    title: "Microsoft: Excel specifications and limits"
  - id: date1904
    resource: https://support.microsoft.com/en-us/office/date-systems-in-excel-e7fe7167-48a9-4b96-bb53-5612a800b487
    title: "Microsoft: Date systems in Excel"
  - id: bug1900
    resource: https://learn.microsoft.com/en-us/office/troubleshoot/excel/wrongly-assumes-1900-is-leap-year
    title: "Microsoft: Excel incorrectly assumes that the year 1900 is a leap year"
  - id: rfc6266
    resource: https://www.rfc-editor.org/rfc/rfc6266.txt
    title: "RFC 6266: Content-Disposition in HTTP"
  - id: srb
    resource: https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-ann-async.html
    title: "Spring Framework: Asynchronous Requests"
  - id: bootprops
    resource: https://docs.spring.io/spring-boot/appendix/application-properties/index.html
    title: "Spring Boot: Common Application Properties"
  - id: owaspcsv
    resource: https://owasp.org/www-community/attacks/CSV_Injection
    title: "OWASP: CSV Injection"
  - id: owaspupload
    resource: https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html
    title: "OWASP: File Upload Cheat Sheet"
  - id: fastexcel
    resource: https://github.com/dhatim/fastexcel
    title: "GitHub: dhatim/fastexcel"
  - id: easyexcel
    resource: https://github.com/alibaba/easyexcel
    title: "GitHub: alibaba/easyexcel"
  - id: fesod
    resource: https://github.com/apache/fesod
    title: "GitHub: apache/fesod"
---

# 한 줄 정의

Apache POI는 Java로 Excel 같은 Office 파일을 읽고 쓰는 라이브러리다. xlsx 전체를 Heap에 올리는 XSSF와, 앞에서 뒤로 흘려보내는 SXSSF·SAX 중에서 파일 크기에 맞게 고르는 것이 핵심이다.

# 핵심 용어

- **OOXML(Office Open XML)**: xlsx, docx, pptx의 형식. zip 안에 XML 파일들이 들어 있다.
- **Workbook, Sheet, Row, Cell**: 파일, sheet, row, cell을 나타내는 POI의 interface. 형식이 달라도 같은 이름을 쓴다.
- **HSSF**: 옛 xls(binary 형식)를 다루는 구현.
- **XSSF**: xlsx를 다루는 구현. 파일 전체를 객체로 만들어 Heap에 둔다.
- **SXSSF**: xlsx를 streaming으로 쓰는 구현. 읽기는 하지 못한다.
- **window**: SXSSF가 Heap에 남겨 두는 최근 row의 개수. 기본값은 100이다.
- **flush**: window를 넘친 row를 임시 파일에 쓰고 Heap에서 지우는 동작.
- **SAX**: XML을 앞에서부터 읽으며 태그마다 callback을 부르는 방식. 큰 xlsx를 읽을 때 쓴다.
- **Shared Strings Table**: 문자열을 한 번만 저장하고 cell은 번호로 가리키는 목록.
- **CellStyle**: 글꼴, 배경색, 숫자 형식의 묶음. workbook에 속하고 개수 한도가 있다.
- **DataFormatter**: cell 값을 Excel 화면에 보이는 문자열로 바꾸는 class.
- **FormulaEvaluator**: 수식 cell을 다시 계산하는 class.
- **zip bomb**: 작은 zip이 압축을 풀면 아주 크게 불어나게 만든 공격 파일.
- **Formula Injection**: 사용자가 넣은 값이 Excel에서 수식으로 실행되는 공격. CSV Injection이라고도 부른다.

# 외워둘 숫자

- xlsx 한 sheet의 한도: 1,048,576 row × 16,384 column.[^excelspec] xls는 65,536 row × 256 컬럼이다.[^stylejd]
- CellStyle 한도: xlsx 64,000개, xls 4,000개.[^stylejd]
- cell 하나의 문자열: 최대 32,767자.[^excelspec]
- SXSSF window 기본값: 100 row. `-1`이면 무제한이라 flush하지 않는다.[^sxjd]
- zip bomb 기준: `MIN_INFLATE_RATIO` 0.01, zip 안의 파일 최대 1,000개.[^zipjd]
- Spring Boot upload 기본 한도: 파일 하나 1MB, 요청 전체 10MB.[^bootprops]
- XSSF Heap: 10 column × 8만 row에 665MB (POI 6.0.1로 직접 잰 값).
- 최신 버전: 6.0.1 (2026-12-13). 6.x는 Java 17 이상이 필요하다.[^index]

# 전체 정리

## 시작하기: 의존성과 첫 파일

xlsx를 다루려면 `poi-ooxml` 하나를 넣는다. xls용 `poi`는 함께 따라온다.[^components]

```kotlin
implementation("org.apache.poi:poi-ooxml:6.0.1")
```

```java
try (var wb = new XSSFWorkbook(); var out = new FileOutputStream("orders.xlsx")) {
    var sheet = wb.createSheet("orders");
    var row = sheet.createRow(0);
    row.createCell(0).setCellValue("keyboard");
    row.createCell(1).setCellValue(9000);
    wb.write(out);
}
```

번호는 모두 0부터 센다. `createRow(0)`이 Excel의 1번 row다. 만든 적 없는 row와 cell을 `getRow`, `getCell`로 꺼내면 `null`이 온다.

조심할 것은 세 가지다.

- **jar 버전을 섞지 않는다.** `poi`와 `poi-ooxml`의 버전이 다르거나 오래된 jar가 classpath에 남아 있으면 "method를 찾을 수 없다"는 오류가 난다.[^faq] `gradle dependencies`로 확인한다.
- 기본으로 따라오는 `poi-ooxml-lite`에는 자주 쓰는 schema class만 있다. 드문 기능에서 class가 없다는 오류가 나면 `poi-ooxml-full`로 바꾼다.[^components]
- sheet 이름에는 `/ \ ? * [ ] :`를 쓸 수 없다. `WorkbookUtil.createSafeSheetName("2026/12 주문[전체]")`은 `2026 12 주문 전체 `로 바꿔 준다.

## HSSF, XSSF, SXSSF 비교

세 구현이 같은 interface(`org.apache.poi.ss.usermodel`)를 따른다.[^ss] 그래서 코드 대부분은 그대로 두고 생성자만 바꿀 수 있다.

| | HSSF | XSSF | SXSSF |
|---|---|---|---|
| 형식 | xls (binary) | xlsx (OOXML) | xlsx (OOXML) |
| 읽기 | 된다 | 된다 | 안 된다 |
| 쓰기 | 된다 | 된다 | 된다. 앞에서 뒤로 |
| Heap | 전체 | 전체 | window만큼 |
| row 한도 | 65,536 | 1,048,576 | 1,048,576 |
| 임시 파일 | 없음 | 없음 | sheet마다 하나 |
| 수식 계산 | 된다 | 된다 | window 안의 cell만 |

읽을 때는 `WorkbookFactory.create(file)`을 쓰면 내용을 보고 HSSF나 XSSF를 골라 준다. xls 파일을 `XSSFWorkbook`으로 바로 열면 `OLE2NotOfficeXmlFileException`이 난다.

SXSSF에도 Heap에 남는 것이 있다. merged region, hyperlink, comment는 flush되지 않는다.[^howto] row마다 cell을 merge하면 SXSSF를 써도 Heap이 계속 늘어난다.

SXSSF는 기본으로 Shared Strings Table을 쓰지 않고 문자열을 cell에 바로 적는다. 생성자의 네 번째 인자를 `true`로 주면 표를 쓴다. 파일은 작아지지만 문자열 목록이 Heap에 쌓인다.[^sxjd]

## Cell type과 DataFormatter

cell의 type은 여섯 가지다. **날짜는 따로 없다.** 숫자에 날짜 형식을 입힌 것이다.

| `CellType` | 꺼내는 메서드 | 조심할 것 |
|---|---|---|
| `STRING` | `getStringCellValue()` | 앞뒤 공백이 그대로 온다 |
| `NUMERIC` | `getNumericCellValue()` | 항상 `double`이다 |
| `BOOLEAN` | `getBooleanCellValue()` | |
| `FORMULA` | `getCellFormula()` | 결과 type은 `getCachedFormulaResultType()` |
| `BLANK` | | style만 있는 cell |
| `ERROR` | `getErrorCellValue()` | `#N/A`, `#DIV/0!` |

type이 맞지 않는 메서드를 부르면 예외다. 상품 코드 컬럼에 사용자가 숫자를 넣으면 바로 터진다.

```text
java.lang.IllegalStateException: Cannot get a STRING value from a NUMERIC cell
```

**DataFormatter**는 type과 상관없이 화면에 보이는 문자열을 준다.[^dfjd] 사용자가 올린 파일을 읽을 때 기본으로 쓴다.

```java
var formatter = new DataFormatter();
String code = formatter.formatCellValue(row.getCell(0)); // null이면 ""
```

형식이 `00000`인 숫자 1012는 `01012`로 나온다. 반대로 형식이 없는 긴 숫자 1012345678901은 `1.01235E+12`가 된다. 바코드나 긴 번호는 문자열 cell로 받게 템플릿에서 정해 둔다. 금액 계산에는 보이는 문자열이 아니라 원래 값을 `BigDecimal`로 바꿔 쓴다.

## 날짜: serial number와 1900/1904

Excel은 날짜를 **serial number**, 즉 기준일부터 센 일수로 저장한다. 기준이 두 가지다.[^date1904]

| Date system | 46380의 뜻 | 쓰는 곳 |
|---|---|---|
| 1900 | 2026-12-24 | 기본값 |
| 1904 | 2030-12-25 | 옛 Mac용 Excel에서 만든 파일 |

`cell.getLocalDateTimeCellValue()`는 workbook 설정을 보고 알맞은 기준으로 바꾼다. serial number를 직접 계산하면 4년이 어긋날 수 있다. SAX로 읽을 때도 workbook의 `date1904` 설정을 따로 확인한다.

쓸 때는 style을 함께 줘야 한다. 빼먹으면 화면에 `46380`이 보인다.

```java
var date = wb.createCellStyle();
date.setDataFormat(wb.createDataFormat().getFormat("yyyy-mm-dd"));

var cell = row.createCell(3);
cell.setCellValue(LocalDate.of(2026, 12, 24));
cell.setCellStyle(date);
```

읽을 때는 `DateUtil.isCellDateFormatted(cell)`로 날짜인지 먼저 묻는다. 사용자가 `2026.12.24`처럼 문자열로 넣은 cell은 `STRING`이라 따로 parse한다.

Excel은 1900년을 윤년으로 잘못 다룬다. 없는 날인 1900-02-29가 60번이다.[^bug1900] 1900년 3월 전 날짜만 영향을 받는다. serial number에는 time zone이 없다. `Instant`는 어느 지역 시각으로 적을지 먼저 정하고 `LocalDateTime`으로 바꾼다.

## Style, merge, freeze pane, data validation

보고서에 필요한 기능은 대부분 sheet의 메서드 하나로 끝난다.[^quick]

```java
var head = wb.createCellStyle();
var bold = wb.createFont();
bold.setBold(true);
head.setFont(bold);
head.setFillForegroundColor(IndexedColors.GREY_25_PERCENT.getIndex());
head.setFillPattern(FillPatternType.SOLID_FOREGROUND);

sheet.addMergedRegion(CellRangeAddress.valueOf("A1:D1"));
sheet.createFreezePane(0, 2);                              // 위 2 row 고정
sheet.setAutoFilter(CellRangeAddress.valueOf("A2:D100"));
sheet.setColumnWidth(0, 14 * 256);                         // 글자 폭의 1/256 단위

var dv = sheet.getDataValidationHelper();
var rule = dv.createValidation(
    dv.createExplicitListConstraint(new String[] {"1", "2", "3"}),
    new CellRangeAddressList(2, 99, 2, 2));                // C3:C100
rule.setShowErrorBox(true);
sheet.addValidationData(rule);
```

- 배경색은 `setFillForegroundColor`와 `setFillPattern`을 함께 불러야 보인다.
- merged region의 값은 왼쪽 위 cell에만 있다. 나머지를 읽으면 빈 값이다.
- `autoSizeColumn`은 모든 cell의 글자 폭을 재므로 느리다. column 폭을 고정하는 편이 낫다. SXSSF에서는 `trackAllColumnsForAutoSizing()`을 먼저 부르지 않으면 `IllegalStateException`이 난다.
- 글자 폭 계산에는 font가 필요하다. font가 없는 컨테이너에서 실패하면 font 패키지를 설치하거나 `-Dorg.apache.poi.ss.ignoreMissingFontSystem=true`를 준다.[^config]
- data validation은 화면의 도움말이다. 붙여 넣기로 우회할 수 있으므로 서버에서 다시 검증한다.

## Formula와 FormulaEvaluator

수식은 `=` 없이 영어 함수 이름과 쉼표로 쓴다.[^formula] `=`를 붙이면 `FormulaParseException`이 난다.

```java
cell.setCellFormula("SUM(B2:B100)");
```

POI는 수식을 저장만 한다. 단계에서 본 것처럼 결과 `<v>`는 따로 계산해야 생긴다.

| 방법 | 하는 일 | 쓸 때 |
|---|---|---|
| `evaluator.evaluate(cell)` | 값만 돌려준다. cell은 그대로 | 값을 한 번 읽을 때 |
| `evaluator.evaluateFormulaCell(cell)` | 결과를 cell에 저장. 수식은 유지 | 파일에 결과를 남길 때 |
| `evaluator.evaluateInCell(cell)` | 수식을 결과 값으로 바꾼다 | 수식을 숨길 때 |
| `evaluator.evaluateAll()` | 전체 수식을 계산 | 저장 직전 |
| `wb.setForceFormulaRecalculation(true)` | Excel이 열 때 계산한다 | 사람이 Excel로 열 파일 |

FormulaEvaluator는 계산한 값을 cache한다. 입력 cell을 바꿨으면 `notifyUpdateCell`이나 `clearAllCachedResultValues`를 부른다.[^eval] 값을 모두 넣은 뒤 마지막에 한 번 계산하는 순서가 가장 단순하다.

Excel의 모든 함수를 계산하지는 못한다. `CUBEVALUE`처럼 지원하지 않는 함수는 `NotImplementedException`을 낸다. SXSSF에서는 flush된 row를 참조하는 수식을 계산하면 `RowFlushedException`이 난다. 이때는 Excel에 맡긴다.

다른 프로그램이 이 파일을 바로 읽는다면 `setForceFormulaRecalculation`만으로는 부족하다. 결과가 비어 있기 때문이다.

## Template 채우기

디자인이 복잡한 보고서는 사람이 Excel로 템플릿을 만들고 코드는 값만 채운다. style 코드가 사라지고, 디자인을 고칠 때 배포가 필요 없다.

```java
try (var in = getClass().getResourceAsStream("/report.xlsx");
     var wb = new XSSFWorkbook(in)) {
    var sheet = wb.getSheet("orders");
    sheet.shiftRows(3, sheet.getLastRowNum(), 1);   // 아래로 한 row 민다
    var row = sheet.createRow(3);
    row.copyRowFrom(sheet.getRow(2), new CellCopyPolicy()); // style까지 복사
    row.getCell(0).setCellValue("monitor");
    wb.write(out);
}
```

돌려 보니 row가 끼어든 뒤에도 CellStyle 개수는 그대로 4개였다. 같은 workbook 안의 복사는 style을 새로 만들지 않는다.

- cell 위치를 `B7`처럼 코드에 적으면 템플릿을 고칠 때 깨진다. **named range**로 이름을 붙여 `wb.getName("total")`로 찾는다.
- chart는 새로 만들기가 제한적이다.[^limits] 템플릿에 chart를 미리 넣고 데이터 범위만 채운다.
- 템플릿은 `InputStream`으로 연다. `new XSSFWorkbook(file)`로 열고 다른 파일에 `write`한 뒤 닫아 보니 **원본 템플릿까지 바뀌었다**.
- row가 많으면 머리글을 XSSF로 채우고 `new SXSSFWorkbook(xssf, 100)`으로 감싼 뒤 이어 쓴다. 템플릿에 있던 row를 다시 만들면 "already written to disk" 예외가 난다.

## 큰 파일 읽기: XSSFReader와 SAX

sheet XML을 SAX로 읽는 코드의 뼈대다.[^howto]

```java
class Rows implements SheetContentsHandler {
    private String[] cur;

    public void startRow(int rowNum) { cur = new String[10]; }

    public void cell(String ref, String value, Comment comment) {
        cur[new CellReference(ref).getCol()] = value;   // 빈 cell은 건너뛴다
    }

    public void endRow(int rowNum) { /* 1,000개씩 모아 저장 */ }
}

try (var pkg = OPCPackage.open(file, PackageAccess.READ)) {
    var reader = new XSSFReader(pkg);
    var strings = new ReadOnlySharedStringsTable(pkg);
    var xml = XMLHelper.newXMLReader();
    xml.setContentHandler(new XSSFSheetXMLHandler(
        reader.getStylesTable(), strings, new Rows(), new DataFormatter(), false));
    try (var sheet = reader.getSheetsData().next()) {
        xml.parse(new InputSource(sheet));
    }
}
```

100만 row 파일도 Heap 7MB로 11.6초에 읽었다. 다만 Shared Strings Table은 Heap에 올라간다. 서로 다른 문자열이 많은 8만 row 파일에서는 30MB를 썼다. 같은 파일을 XSSF로 열면 685MB였다.

- 6.x에서 `cell`의 세 번째 인자가 `XSSFComment`에서 `Comment`로 바뀌었다. 옛 메서드는 deprecated다.
- 가능하면 `InputStream`보다 `File`로 연다. `InputStream`은 내용을 Heap에 담아야 해서 더 많이 쓴다.[^quick]
- 받은 값은 batch insert로 나눠 저장한다. 실패한 row 번호와 이유를 모아 사용자에게 돌려준다.

## Download 응답: Content-Disposition과 streaming

파일 이름에 한글이 있으면 header를 직접 이어 붙이지 않는다. RFC 6266은 ASCII가 아닌 이름을 `filename*`에 넣게 한다.[^rfc6266] Spring의 `ContentDisposition`이 만들어 준다.

```java
@GetMapping("/orders/export")
ResponseEntity<StreamingResponseBody> export() {
    var file = ContentDisposition.attachment()
        .filename("주문 목록.xlsx", StandardCharsets.UTF_8).build();
    StreamingResponseBody body = out -> {
        try (var wb = new SXSSFWorkbook(100)) {
            // row 쓰기
            wb.write(out);
        }
    };
    return ResponseEntity.ok()
        .contentType(MediaType.parseMediaType(
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"))
        .header(HttpHeaders.CONTENT_DISPOSITION, file.toString())
        .body(body);
}
```

실제 응답 header다. `filename`은 옛 client를 위한 대체 이름이다.

```text
content-disposition: attachment; filename="_____ ______.xlsx"; filename*=UTF-8''%EC%A3%BC%EB%AC%B8%20%EB%AA%A9%EB%A1%9D.xlsx
```

- **StreamingResponseBody**는 응답 stream에 바로 쓰는 return type이다.[^srb] `byte[]`로 모으지 않아 Heap을 아낀다.
- 쓰는 도중 예외가 나면 이미 200을 보낸 뒤다. 테스트에서도 client는 오류 응답이 아니라 끊긴 연결을 받았다. 권한 확인과 조회 가능 여부는 streaming을 시작하기 전에 검사한다.
- 다른 origin의 JavaScript에서 파일 이름을 읽으려면 `Access-Control-Expose-Headers: Content-Disposition`이 필요하다.

## Upload 검증과 Formula Injection

파일을 여는 쪽과, 받은 값을 다시 내보내는 쪽을 모두 막는다.

| 위험 | 막는 법 |
|---|---|
| 너무 큰 파일 | `spring.servlet.multipart.max-file-size`, 앞단 proxy의 body 제한 |
| 확장자만 바꾼 파일 | `FileMagic.valueOf(file)`이 `OOXML`인지 확인 |
| zip bomb | `ZipSecureFile` 기본값 유지, `setMaxEntrySize`를 낮춤 |
| macro | xls를 받지 않고 `wb.isMacroEnabled()`면 거절한다. POI는 읽은 macro를 그대로 보존한다[^limits] |
| 예상 못 한 오류 | 넓은 `catch`, timeout, 별도 process[^security] |
| row 폭탄 | SAX로 읽다가 정한 row 수를 넘으면 중단 |
| 원본 파일 이름 | 저장할 때 새 이름을 만든다[^owaspupload] |

**Formula Injection**은 상품 이름에 `=HYPERLINK(...)` 같은 값을 넣어 두고, 관리자가 CSV를 열 때 수식으로 실행되게 하는 공격이다. `=`, `+`, `-`, `@`, tab, CR로 시작하는 값이 위험하다.[^owaspcsv]

xlsx에서 `setCellValue("=1+1")`은 `STRING` cell이 된다. 확인해 보니 다시 읽어도 수식이 아니었다. 사용자 입력을 `setCellFormula`에 이어 붙이지만 않으면 된다. 그러나 **CSV에는 type이 없다**. CSV로 내보낼 때는 위험한 문자로 시작하는 값 앞에 작은따옴표를 붙이고 큰따옴표로 감싼다. 음수까지 바뀌므로 숫자 컬럼은 빼고 적용한다.

## 비동기 export와 운영

수십만 row는 요청 하나에서 만들지 않는다. SXSSF로도 100만 row에 11.5초가 걸렸고, DB 조회 시간은 따로다. 앞단 proxy의 timeout에 걸리면 사용자가 다시 눌러 같은 작업이 겹친다.

1. `POST /exports`가 작업을 저장하고 `202 Accepted`와 작업 id를 돌려준다.
2. worker가 SXSSF로 파일을 만들어 object storage에 올린다.
3. 사용자는 상태를 확인하고 [signed URL](google-cloud.md)로 받는다.

| 증상 | 원인 | 고치기 |
|---|---|---|
| export할 때 Heap 급증 | DB 결과를 `List`로 전부 받음 | cursor나 page로 나눠 읽는다 |
| 디스크가 참 | 닫지 않은 SXSSF의 임시 파일 | try-with-resources, `setCompressTempFiles(true)` |
| 같은 작업이 여러 개 | 반복 클릭 | 사용자별 동시 작업 수 제한 |
| cell 값이 섞임 | 여러 thread가 한 workbook에 씀 | workbook은 thread 하나만 쓴다[^faq] |

SXSSF로 바꿔도 조회 결과를 `List`에 담으면 Heap은 그대로 찬다. **읽기부터 쓰기까지 전부 streaming**이어야 한다. MyBatis는 `Cursor`, JPA는 `Stream`과 fetch size를 쓴다.

임시 파일에는 주문 데이터가 평문으로 남는다. 임시 디렉터리 권한을 앱 사용자로 제한한다.[^security] 컨테이너에서는 임시 디렉터리 용량도 row 수에 맞춰 잡는다.

## Test

xlsx는 byte로 비교하면 안 된다. 만든 시각 같은 metadata가 들어가 매번 달라진다. **만든 파일을 다시 열어 값으로 확인**한다.

```java
@Test
void export_writes_all_rows() throws Exception {
    var out = new ByteArrayOutputStream();
    report.write(List.of(new Order("keyboard", 9000, 2, LocalDate.of(2026, 12, 24))), out);

    try (var wb = new XSSFWorkbook(new ByteArrayInputStream(out.toByteArray()))) {
        var row = wb.getSheet("orders").getRow(2);
        var formatter = new DataFormatter();
        assertThat(formatter.formatCellValue(row.getCell(0))).isEqualTo("keyboard");
        assertThat(formatter.formatCellValue(row.getCell(1))).isEqualTo("9,000");
        assertThat(formatter.formatCellValue(row.getCell(3))).isEqualTo("2026-12-24");
    }
}
```

DataFormatter로 읽으면 값과 style의 숫자 형식을 함께 확인한다.

| 테스트할 것 | 방법 |
|---|---|
| Heap 한도 | 운영 최대 row 수로 만들고 test JVM에 `-Xmx128m` |
| CellStyle 누적 | `wb.getNumCellStyles()`가 row 수와 상관없이 일정한지 |
| 임시 파일 정리 | 닫은 뒤 임시 디렉터리가 비었는지 |
| 잘못된 upload | 빈 파일, CSV를 xlsx로 바꾼 파일, 머리글이 다른 파일 |
| 빈 cell | 가운데 cell이 빈 row를 SAX로 읽어 컬럼이 맞는지 |

실제 Excel이 저장한 파일도 fixture로 하나 둔다. POI로 만든 파일은 POI가 늘 잘 읽기 때문이다.

## 버전, CVE, 대안 라이브러리

6.0.0부터 Java 17이 필요하다. 5.x에서 올릴 때는 DataFormatter의 기본 동작을 확인한다. 5.x는 수식 cell에 수식 문자열을 돌려줬고, 6.x는 저장된 결과를 돌려준다.[^changes]

CVE-2025-31672는 zip 안에 같은 이름의 파일을 두 개 넣어 프로그램마다 다른 내용을 읽게 만드는 문제다. `poi-ooxml` 5.4.0에서 고쳤다.[^index] 다른 라이브러리가 POI를 끌고 오는 경우가 많으므로 의존성 전체를 [검사](../concepts/dependency-security.md)한다.

| 라이브러리 | 상태 (2026-12) | 특징 |
|---|---|---|
| Apache POI 6.0.1 | 활발 | 기능이 가장 넓다. style, 수식, chart, xls |
| FastExcel (dhatim) 0.20.4 | 활발[^fastexcel] | 쓰기와 읽기 모두 streaming. API가 작다 |
| Apache Fesod 2.1.0-incubating | 활발, Apache incubating[^fesod] | EasyExcel 계열. annotation으로 class와 매핑. 안에서 POI를 쓴다 |
| EasyExcel 4.0.3 | 저장소 archived[^easyexcel] | 새로 도입하지 않는다 |

FastExcel로 숫자 cell 200만 개(20만 row × 10 column)를 `-Xmx128m`에서 써 보니 Heap 5MB, 0.6초였다. 1,000 row마다 `ws.flush()`를 불렀다. 단순한 표만 내보낸다면 좋은 후보다. "FastExcel"은 두 프로젝트의 이름이다. `org.dhatim`과, Fesod의 전신인 `cn.idev.excel`을 구분한다.

형식이 필요 없고 다른 프로그램이 읽을 데이터라면 CSV가 가장 단순하다. 다만 type, style, 여러 sheet가 없다.

## 더 깊이

- [Encryption](https://poi.apache.org/encryption.html): 암호가 걸린 xlsx 읽고 쓰기
- [XWPF](https://poi.apache.org/components/document/index.html): Word 문서(docx)
- [XSLF](https://poi.apache.org/components/slideshow/index.html): PowerPoint 문서(pptx)
- [Conditional Formatting과 그림, chart](https://poi.apache.org/components/spreadsheet/quick-guide.html): 예제 모음
- [사용자 정의 함수](https://poi.apache.org/components/spreadsheet/user-defined-functions.html): FormulaEvaluator에 함수 추가
- [Configuration](https://poi.apache.org/components/configuration.html): 크기 한도와 system property 전체
- [Logging](https://poi.apache.org/components/logging.html): 로그 설정

# 면접 질문

## XSSF로 큰 Excel을 만들면 왜 OOM이 나나?

xlsx는 zip으로 압축된 XML이고, XSSF는 그 내용을 전부 Java 객체로 만들어 Heap에 둡니다. row, cell, 문자열이 각각 객체라서 파일 크기보다 훨씬 많은 메모리를 씁니다. 직접 재 보니 10 컬럼에 8만 row인 4MB 파일이 Heap을 665MB 썼습니다. 새 파일을 쓸 때는 SXSSF, 큰 파일을 읽을 때는 SAX로 바꿔 Heap을 일정하게 유지합니다. DB 조회도 cursor로 나눠 읽어야 효과가 있습니다.

## SXSSF는 어떻게 메모리를 아끼고, 무엇을 못 하나?

최근 row만 window에 두고, 넘친 row는 임시 파일로 flush합니다. window 기본값은 100입니다. 그래서 flush된 row는 다시 읽거나 고칠 수 없고 `getRow`가 `null`을 줍니다. 그 row를 참조하는 수식도 계산하지 못합니다. merged region처럼 Heap에 남는 것도 있습니다. 임시 파일을 지우려면 반드시 닫아야 합니다.

## 운영에서만 "maximum number of Cell Styles" 예외가 납니다. 원인은?

반복문 안에서 `createCellStyle()`을 부른 것이 원인입니다. CellStyle은 cell이 아니라 workbook에 속하고, xlsx에서는 64,000개가 한도입니다. 테스트는 row가 적어 한도에 닿지 않았을 뿐입니다. 종류마다 한 번만 만들어 재사용하면 해결됩니다.

## POI로 값을 바꿨는데 수식 cell이 옛 값을 줍니다. 왜인가?

수식 cell에는 수식과 마지막 계산 결과가 따로 저장되고, POI는 자동으로 다시 계산하지 않습니다. 서버에서 값이 필요하면 `FormulaEvaluator`로 계산합니다. 사람이 Excel로 열 파일이면 `setForceFormulaRecalculation(true)`로 Excel에 맡깁니다.

## 사용자가 올린 Excel을 처리할 때 무엇을 막아야 하나?

먼저 파일 크기를 제한하고 내용으로 형식을 확인합니다. zip bomb은 POI의 `ZipSecureFile` 검사를 켜 두고, row 수 상한을 정해 SAX로 읽다가 넘으면 멈춥니다. 파싱은 예상 못 한 예외와 긴 처리 시간이 있을 수 있어 넓게 잡고 timeout을 둡니다. 받은 값을 CSV로 내보낼 때는 Formula Injection도 막습니다.

## 100만 row export를 설계한다면?

요청 안에서 만들지 않고 비동기 작업으로 넘깁니다. API는 202와 작업 id를 돌려주고, worker가 DB cursor로 읽어 SXSSF로 쓴 뒤 object storage에 올립니다. 사용자는 상태를 확인하고 기한이 있는 URL로 받습니다. xlsx는 한 sheet에 1,048,576 row가 한도이므로 넘으면 sheet를 나누거나 CSV를 제안합니다. 동시 작업 수와 임시 디스크 용량도 제한합니다.

# 최신 동향

- **6.0 출시 (2026-10-22)**: Java 17 이상이 필요하고, 오래 deprecated였던 메서드가 사라졌다. DataFormatter가 수식 cell의 저장된 결과를 기본으로 쓴다. 6.0.1은 2026-12-13에 나왔다.[^index]
- **zip 검사 강화**: 5.4.0(2025-01)에서 중복된 zip entry 이름을 거부하기 시작했다(CVE-2025-31672). 6.0.0은 이 검사를 더 강화하고 암호화된 임시 zip에도 zip bomb 검사를 적용했다.[^changes]
- **EasyExcel에서 Fesod로**: EasyExcel 저장소는 archived 상태다.[^easyexcel] 같은 계열의 Fesod가 Apache incubator에서 이어지고, 2026-10-07에 2.1.0-incubating이 나왔다.[^fesod]
- **소스 저장소 이전**: 2025년 7월에 SVN에서 Git으로 옮겼다.[^index]

# 이어지는 레슨

## 먼저

- [Java](java.md): Heap과 OOM을 읽는 법
- [Spring Boot](spring-boot.md): download와 upload를 받는 controller

## 다음

- [Spring Batch](spring-batch.md): 읽은 row를 chunk로 나눠 저장한다
- [Batch 처리](../concepts/batch-processing.md): 오래 걸리는 export를 요청 밖으로 뺀다
- [Google Cloud (Storage, IAM)](google-cloud.md): 만든 파일을 signed URL로 내려준다
- [Univer](univer.md): 내려받는 대신 브라우저에서 바로 고치는 스프레드시트

[^index]: Apache POI: Project News
[^changes]: Apache POI: Changelog
[^components]: Apache POI: Component Overview
[^ss]: Apache POI: HSSF and XSSF Overview
[^quick]: Apache POI: Busy Developers' Guide
[^howto]: Apache POI: The New Halloween Document (How-To)
[^limits]: Apache POI: Limitations
[^eval]: Apache POI: Formula Evaluation
[^formula]: Apache POI: Formula Support
[^faq]: Apache POI: FAQ
[^zipjd]: Javadoc: ZipSecureFile
[^config]: Apache POI: Configuration
[^security]: Apache POI: Security guidance
[^sxjd]: Javadoc: SXSSFWorkbook
[^dfjd]: Javadoc: DataFormatter
[^stylejd]: Javadoc: SpreadsheetVersion
[^excelspec]: Microsoft: Excel specifications and limits
[^date1904]: Microsoft: Date systems in Excel
[^bug1900]: Microsoft: Excel incorrectly assumes that the year 1900 is a leap year
[^rfc6266]: RFC 6266: Content-Disposition in HTTP
[^srb]: Spring Framework: Asynchronous Requests
[^bootprops]: Spring Boot: Common Application Properties
[^owaspcsv]: OWASP: CSV Injection
[^owaspupload]: OWASP: File Upload Cheat Sheet
[^fastexcel]: GitHub: dhatim/fastexcel
[^easyexcel]: GitHub: alibaba/easyexcel
[^fesod]: GitHub: apache/fesod
