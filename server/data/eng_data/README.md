# Lite om eng_program_datas

Filen innehåller ett object som har 11 attribut, varje attribut motsvarar ett av ingenjörsprogrammen och nyckeln är programkoden till programmet.

Varje program har sedan attributen courses, classifications, quiz_classifications, study_plan och course_website

## courses 
courses är en array av alla kurser som är obligatoriska för programmet
kursobjekten är lite nedskalade från all_courses och har attributen id, 
credits, classifications och semester_period. 

## classifications
classifications innehåller den lite förenklade versionen av alla kursers klassifikationer, (ex matematik, bioinformatik eller inbyggda system), denna är nyckel attributens värde är en procentsats (i decimaler) som anger hur stor del av programmet de utgör. De flesta värden är avrundade till 2 decimaler men pga avrundningsfel hos datorn så ser vissa tal lite långa ut, detta borde inte bli ett problem för grafiken om vi vill skriva ut procenten bör Math.round användas för att ta bort resterande decmaler

## quiz_classifications
quiz_classifications innehåller en föreklad klassifikation av ämnena för att de ska vara lättare att tolka för gymnasieelever. Denna är utformad på samma sätt som classifications där namnet är nyckeln och värdet är en procentsats avrundad till två decimaler

Fick höfta lite på vad varje ämne ungefär skulle kunna motsvara och det kan behöva anpassas senare. Exempelvis blev det väldigt mycket biologi eftersom jag klassade mycket som hade med miljö och medicin som biologi. I princip som jag tyckte inte föll under naturvetenskap eller ekonomi blev klassat som samhällsvetenskap vilket kanske blir lite konstigt. tänkte dock att det är onödigt att lägga till ett eget ämne för typ filosofi eftersom det inte lär vara många program som har filosofikurser