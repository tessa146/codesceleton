<template>
    <header>
        <h1>FAQ</h1>
        <!-- <h2> programmeName </h2> -->
        <h2> Få svar på dina frågor från studenter på programmet! </h2>
    </header>
    <main>
        <section>
            <h3>Se svaren på frågor som andra har ställt</h3>
            <!-- Här lägger vi in alla frågor och svar med hjälp av Answercomponent -->
        </section>
        <footer>
            <form>
              <!--<label for="newquestion">Fullständigt namn</label><br>-->
              <div class="wrapper">
                <input type="text" id="newquestion" v-model="nq" required="required" placeholder="Skriv din fråga här">
                <button type="submit" id="sendquestion">
                ↑
                </button>
              </div>
              <div class="consent">
              <input type="checkbox" id="showquestion" v-model="sq">
              <label for="showquestion">Kan vi anonymt visa din fråga för andra på denna sida?</label>
              </div>
            </form>
        </footer>
    </main>
</template>
<style scoped>
    footer {
        position: fixed;
        bottom: 1em;
        left: 2em;
        right: 2em;
            }
    form {
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 1em;
            }
    .wrapper {
        display: flex;
        flex:1;
        align-items: center;
        max-width: 48em;
        border: 0.1em solid;

  }

    .consent {
        width: 10em;
        font-size: 0.8em;
        }

    #newquestion {
        flex:1;
        padding: 1em; /*Gör att rutan blir större*/
        font-size: 1em;
        border: none;
        outline: none;
    }
    #sendquestion {
        align-items: center;
        justify-content: center;
        width: 2.4em;
        height: 2.4em;
        border-radius: 50%;
        border: none;
        margin-left: 0.5em;
        margin-right: 0.5em;
    }
    #sendquestion:hover {
        background-color: green;
    }
</style>
